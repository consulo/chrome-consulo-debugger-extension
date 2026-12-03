/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// Popup of the extension: the state of the connection to Consulo and of debugging in the current tab.

var Consulo_Popup = {};

Consulo_Popup.render = function(tab, state) {
    var connection = document.getElementById('connection');
    connection.classList.toggle('connected', state.connected);
    document.getElementById('connectionText').textContent =
        I18n.message(state.connected ? '_PopupConnected' : '_PopupDisconnected');

    var debugged = tab !== undefined && state.debuggedTab === tab.id;
    document.getElementById('tabText').textContent =
        I18n.message(debugged ? '_PopupTabDebugged' : '_PopupTabNotDebugged');

    var hint;
    if (debugged) {
        hint = '_PopupTabDebuggedHint';
    } else if (state.connected) {
        hint = '_PopupStartHint';
    } else {
        hint = '_PopupDisconnectedHint';
    }
    document.getElementById('tabHint').textContent = I18n.message(hint);

    Consulo_Popup.renderSizes(state);

    var stopButton = document.getElementById('stopDebugging');
    stopButton.classList.toggle('hidden', !debugged);
    stopButton.onclick = function() {
        chrome.runtime.sendMessage({type: 'stopDebugging', tabId: tab.id}, function() {
            window.close();
        });
    };
};

// window size presets of the IDE marked to be shown in the popup, and "Size to Fit"
Consulo_Popup.renderSizes = function(state) {
    var presets = state.presets;
    if (!state.connected || !presets) {
        return;
    }
    var list = document.getElementById('sizeList');
    list.innerHTML = '';
    for (var i = 0; i < presets.length; i++) {
        var preset = presets[i];
        if (!preset.showInToolbar) {
            continue;
        }
        var active = state.viewPort && state.viewPort.width == preset.width && state.viewPort.height == preset.height;
        list.appendChild(Consulo_Popup._sizeItem(preset.displayName,
            I18n.message('_PresetWidthHeight', [preset.width, preset.height]), active, {type: 'resizePage', preset: i}));
    }
    list.appendChild(Consulo_Popup._sizeItem(I18n.message('_SizeToFit'), '', false, {type: 'resetPageSize'}));

    document.getElementById('editSizes').onclick = function() {
        chrome.runtime.sendMessage({type: 'showPresetCustomizer'}, function() {
            window.close();
        });
    };
    document.getElementById('sizes').classList.remove('hidden');
};

Consulo_Popup._sizeItem = function(name, size, active, request) {
    var item = document.createElement('a');
    item.href = '#';
    item.className = active ? 'item active' : 'item';
    var nameSpan = document.createElement('span');
    nameSpan.textContent = name;
    item.appendChild(nameSpan);
    var sizeSpan = document.createElement('span');
    sizeSpan.className = 'size';
    sizeSpan.textContent = size;
    item.appendChild(sizeSpan);
    item.onclick = function() {
        chrome.runtime.sendMessage(request, function() {
            window.close();
        });
    };
    return item;
};

window.addEventListener('load', function() {
    I18n.className('i18n');
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.runtime.sendMessage({type: 'getPopupState'}, function(state) {
            Consulo_Popup.render(tabs[0], state);
        });
    });
}, false);

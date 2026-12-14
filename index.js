import * as extensions from '/scripts/extensions.js';
import { startBubbleRenderer } from './renderer.js?v=1.13.5';

let activation;
let runtime;
let menuEntry;

export function activate() {
    if (activation) return activation;
    const pending = Promise.resolve().then(async () => {
        await extensions.ensureExtensionsUiReady?.();
        if (activation !== pending) return;
        const menu = document.getElementById('extensionsMenu');
        if (!menu) throw new Error('没有找到酒馆的魔法棒菜单。');

        runtime = startBubbleRenderer();
        menuEntry = document.createElement('div');
        menuEntry.id = 'tavern-chat-bubbles-settings';
        menuEntry.tabIndex = 0;
        menuEntry.setAttribute('role', 'button');
        menuEntry.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); menuEntry.click(); }
        });
        menuEntry.className = 'list-group-item flex-container flexGap5 interactable';
        menuEntry.style.alignItems = 'center';
        menuEntry.setAttribute('aria-haspopup', 'dialog');

        const icon = document.createElement('div');
        icon.className = 'fa-solid fa-comments extensionsMenuExtensionButton';
        icon.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.textContent = '聊天气泡';
        menuEntry.append(icon, label);
        menuEntry.addEventListener('click', () => runtime?.showSettings());
        menu.append(menuEntry);
        extensions.showHideExtensionsMenu?.();
    }).catch(error => {
        if (activation === pending) deactivate();
        throw error;
    });
    activation = pending;
    return pending;
}

export function deactivate() {
    activation = undefined;
    menuEntry?.remove();
    menuEntry = undefined;
    runtime?.destroy();
    runtime = undefined;
    extensions.showHideExtensionsMenu?.();
}

// Older SillyTavern versions load the entry module without calling lifecycle hooks.
if (typeof extensions.ensureExtensionsUiReady !== 'function') {
    const start = () => activate().catch(error => console.error('[聊天气泡]', error));
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
}

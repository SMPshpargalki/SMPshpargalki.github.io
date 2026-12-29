// =========================================
// УСТАНОВКА ПРИЛОЖЕНИЯ НА ТЕЛЕФОН
// Копирование ссылки на приложение.
// Переключение страниц и история — в app.js (page === 'install').
// =========================================

(function () {
    'use strict';

    const INSTALL_URL = 'https://smpshpargalki.github.io/';

    function init() {
        const installCopyBtn = document.getElementById('install-copy-btn');
        if (!installCopyBtn) {
            console.warn('[Установка] Кнопка #install-copy-btn не найдена — скрипт не активен.');
            return;
        }

        // ---------- Копирование ссылки ----------
        async function copyUrl() {
            let ok = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(INSTALL_URL);
                    ok = true;
                }
            } catch (e) {
                ok = false;
            }

            if (!ok) {
                // Fallback для старых браузеров
                const ta = document.createElement('textarea');
                ta.value = INSTALL_URL;
                ta.style.position = 'fixed';
                ta.style.top = '0';
                ta.style.left = '0';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.focus();
                ta.select();
                try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
                document.body.removeChild(ta);
            }

            const originalText = installCopyBtn.textContent;
            installCopyBtn.textContent = ok ? 'Скопировано!' : 'Не удалось скопировать';
            installCopyBtn.classList.add('copied');
            setTimeout(() => {
                installCopyBtn.textContent = originalText;
                installCopyBtn.classList.remove('copied');
            }, 2000);
        }

        // ---------- Обработчик ----------
        installCopyBtn.addEventListener('click', copyUrl);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

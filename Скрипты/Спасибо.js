// =========================================
// СКАЗАТЬ СПАСИБО
// Содержимое страницы «Сказать спасибо» и копирование номера карты.
// Переключение страниц и история — в app.js (page === 'thanks').
// =========================================

(function () {
    'use strict';

    const CARD_NUMBER = '4279380676533096';

    // Текст страницы (рендерится в #thanks-content)
    const THANKS_PARAGRAPHS = [
        'Здравствуй, коллега!',
        'На создание этого приложения ушло много времени и нервов, но я стараюсь не стоять на месте и делать хорошие обновления, которые помогут тебе в нашей нелёгкой работе.',
        'Если ты хочешь поддержать разработчика, можешь скинуть на «чашечку кофе с булочкой» или на «шаурму».'
    ];

    const COPY_BTN_TEXT = 'Скопировать номер карты';

    function init() {
        const thanksContent = document.getElementById('thanks-content');
        if (!thanksContent) {
            console.warn('[Спасибо] Элемент #thanks-content не найден — скрипт не активен.');
            return;
        }

        // ---------- Рендер содержимого ----------
        function renderContent() {
            thanksContent.innerHTML = '';

            THANKS_PARAGRAPHS.forEach(text => {
                const p = document.createElement('p');
                p.className = 'install-text';
                p.textContent = text;
                thanksContent.appendChild(p);
            });

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'install-copy-btn';
            btn.id = 'thanks-copy-btn';
            btn.textContent = COPY_BTN_TEXT;
            btn.addEventListener('click', copyCard);
            thanksContent.appendChild(btn);
        }

        // ---------- Копирование номера карты ----------
        async function copyCard() {
            const thanksCopyBtn = document.getElementById('thanks-copy-btn');
            let ok = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(CARD_NUMBER);
                    ok = true;
                }
            } catch (e) {
                ok = false;
            }

            if (!ok) {
                // Fallback для старых браузеров
                const ta = document.createElement('textarea');
                ta.value = CARD_NUMBER;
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

            if (thanksCopyBtn) {
                const originalText = thanksCopyBtn.textContent;
                thanksCopyBtn.textContent = ok ? 'Скопировано!' : 'Не удалось скопировать';
                thanksCopyBtn.classList.add('copied');
                setTimeout(() => {
                    thanksCopyBtn.textContent = originalText;
                    thanksCopyBtn.classList.remove('copied');
                }, 2000);
            }
        }

        // ---------- Обработчики ----------
        renderContent();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

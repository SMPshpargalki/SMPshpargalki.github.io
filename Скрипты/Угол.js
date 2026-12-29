// =========================================
// УГОЛ (ЛОГОТИП В ШАПКЕ)
// Клик по логотипу открывает модальное окно выбора картинки.
// Выбранная картинка сохраняется в localStorage и применяется
// при следующем открытии приложения. Если картинка не загрузилась —
// показывается стандартный крестик.
// =========================================

(function () {
    'use strict';

    // Стандартный логотип (используется, если пользователь ничего не выбрал)
    const DEFAULT_LOGO = 'media/Угол/крест.png';

    // Все варианты из папки media/Угол/:
    // крест.png (по умолчанию) + 01.png ... 63.png
    const LOGO_CHOICES = [
        { src: 'media/Угол/крест.png' },
        { src: 'media/Угол/01.png' },
        { src: 'media/Угол/02.png' },
        { src: 'media/Угол/03.png' },
        { src: 'media/Угол/04.png' },
        { src: 'media/Угол/05.png' },
        { src: 'media/Угол/06.png' },
        { src: 'media/Угол/07.png' },
        { src: 'media/Угол/08.png' },
        { src: 'media/Угол/09.png' },
        { src: 'media/Угол/10.png' },
        { src: 'media/Угол/11.png' },
        { src: 'media/Угол/12.png' },
        { src: 'media/Угол/13.png' },
        { src: 'media/Угол/14.png' },
        { src: 'media/Угол/15.png' },
        { src: 'media/Угол/16.png' },
        { src: 'media/Угол/17.png' },
        { src: 'media/Угол/18.png' },
        { src: 'media/Угол/19.png' },
        { src: 'media/Угол/20.png' },
        { src: 'media/Угол/21.png' },
        { src: 'media/Угол/22.png' },
        { src: 'media/Угол/23.png' },
        { src: 'media/Угол/24.png' },
        { src: 'media/Угол/25.png' },
        { src: 'media/Угол/26.png' },
        { src: 'media/Угол/27.png' },
        { src: 'media/Угол/28.png' },
        { src: 'media/Угол/29.png' },
        { src: 'media/Угол/30.png' },
        { src: 'media/Угол/31.png' },
        { src: 'media/Угол/32.png' },
        { src: 'media/Угол/33.png' },
        { src: 'media/Угол/34.png' },
        { src: 'media/Угол/35.png' },
        { src: 'media/Угол/36.png' },
        { src: 'media/Угол/37.png' },
        { src: 'media/Угол/38.png' },
        { src: 'media/Угол/39.png' },
        { src: 'media/Угол/40.png' },
        { src: 'media/Угол/41.png' },
        { src: 'media/Угол/42.png' },
        { src: 'media/Угол/43.png' },
        { src: 'media/Угол/44.png' },
        { src: 'media/Угол/45.png' },
        { src: 'media/Угол/46.png' },
        { src: 'media/Угол/47.png' },
        { src: 'media/Угол/48.png' },
        { src: 'media/Угол/49.png' },
        { src: 'media/Угол/50.png' },
        { src: 'media/Угол/51.png' },
        { src: 'media/Угол/52.png' },
        { src: 'media/Угол/53.png' },
        { src: 'media/Угол/54.png' },
        { src: 'media/Угол/55.png' },
        { src: 'media/Угол/56.png' },
        { src: 'media/Угол/57.png' },
        { src: 'media/Угол/58.png' },
        { src: 'media/Угол/59.png' },
        { src: 'media/Угол/60.png' },
        { src: 'media/Угол/61.png' },
        { src: 'media/Угол/62.png' },
        { src: 'media/Угол/63.png' }
    ];

    function init() {
        const logoEl = document.getElementById('header-logo');
        const logoCrossEl = document.getElementById('logo-cross');
        const logoImgEl = document.getElementById('logo-img');
        const logoModal = document.getElementById('logo-modal');
        const logoChoicesEl = document.getElementById('logo-choices');
        const logoFileInput = document.getElementById('logo-file-input');
        const logoModalClose = document.getElementById('logo-modal-close');

        if (!logoEl || !logoModal) {
            console.warn('[Угол] Элементы логотипа не найдены — скрипт не активен.');
            return;
        }

        // ---------- localStorage ----------
        function getSavedLogo() {
            try { return localStorage.getItem('customLogo'); } catch (e) { return null; }
        }
        function saveLogo(src) {
            try { localStorage.setItem('customLogo', src); } catch (e) {}
        }

        // ---------- Применение логотипа ----------
        function applyLogo(src) {
            if (!logoImgEl || !logoCrossEl) return;

            if (!src) {
                logoImgEl.style.display = 'none';
                logoImgEl.src = '';
                logoCrossEl.style.display = '';
                return;
            }

            logoImgEl.onload = () => {
                logoImgEl.style.display = '';
                logoCrossEl.style.display = 'none';
            };
            logoImgEl.onerror = () => {
                logoImgEl.style.display = 'none';
                logoCrossEl.style.display = '';
            };
            logoImgEl.src = src;
        }

        // Инициализация: применяем сохранённый логотип или стандартный (крест.png)
        applyLogo(getSavedLogo() || DEFAULT_LOGO);

        // ---------- Открытие модального окна ----------
        function openLogoModal() {
            if (!logoChoicesEl) return;

            // Строим сетку вариантов (только картинки, без подписей)
            logoChoicesEl.innerHTML = '';
            LOGO_CHOICES.forEach(choice => {
                const item = document.createElement('div');
                item.className = 'logo-choice';

                const img = document.createElement('img');
                img.src = choice.src;
                img.alt = '';
                img.loading = 'lazy';
                img.onerror = () => {
                    // Если картинка не загрузилась — просто скрываем её,
                    // без текстовой заглушки
                    img.style.visibility = 'hidden';
                };
                item.appendChild(img);

                item.addEventListener('click', () => {
                    applyLogo(choice.src);
                    saveLogo(choice.src);
                    logoChoicesEl.querySelectorAll('.logo-choice').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                });

                logoChoicesEl.appendChild(item);
            });

            // Помечаем активный вариант
            const current = getSavedLogo() || DEFAULT_LOGO;
            logoChoicesEl.querySelectorAll('.logo-choice').forEach((el, idx) => {
                if (LOGO_CHOICES[idx] && LOGO_CHOICES[idx].src === current) {
                    el.classList.add('active');
                }
            });

            logoModal.style.display = 'flex';
            document.documentElement.style.overflow = 'hidden';
            history.pushState({ modal: 'logo' }, '', '#logo-modal');
        }

        // ---------- Закрытие модального окна ----------
        function closeLogoModalUI() {
            logoModal.style.display = 'none';
            document.documentElement.style.overflow = '';
        }

        window.closeLogoModal = function () {
            if (history.state && history.state.modal === 'logo') history.back();
            else closeLogoModalUI();
        };

        // ---------- Обработчики ----------
        logoEl.addEventListener('click', openLogoModal);

        if (logoModalClose) {
            logoModalClose.addEventListener('click', () => window.closeLogoModal());
        }

        if (logoFileInput) {
            logoFileInput.addEventListener('change', (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    const dataUrl = reader.result;
                    applyLogo(dataUrl);
                    saveLogo(dataUrl);
                };
                reader.readAsDataURL(file);
            });
        }

        // ---------- Системная «Назад» ----------
        window.addEventListener('popstate', () => {
            if (logoModal && logoModal.style.display === 'flex') {
                closeLogoModalUI();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

/* =========================================================
   Скрипты/Настройка.js
   Настройки внешнего вида приложения
   ========================================================= */
(function () {
    'use strict';

    const STORAGE_KEY = 'app_appearance_v1';

    // Палитра: 18 цветов (сетка 6×3 в попапе).
    const PALETTE = [
        '#C62828', // красный (кнопка 1 уровня)
        '#3A6EA5', // синий (кнопка 2 уровня)
        '#2E7D32', // зелёный (кнопка 3 уровня)
        '#000000', // чёрный
        '#FFFFFF', // белый
        '#795548', // коричневый
        '#757575', // серый тёмный
        '#9E9E9E', // серый
        '#BDBDBD', // серый светлый
        '#E91E63', // розовый
        '#8E24AA', // фиолетовый
        '#3949AB', // индиго
        '#1E88E5', // голубой
        '#00BCD4', // бирюзовый
        '#8BC34A', // салатовый
        '#FF9800', // оранжевый
        '#00C853', // ярко-зелёный
        '#FFEB3B'  // жёлтый
    ];

    // Три группы кнопок
    const GROUPS = [
        {
            id: 'main',
            title: 'Главное меню',
            btnVar: '--btn-main',
            textVar: '--btn-main-text',
            sizeVar: '--btn-main-size',
            weightVar: '--btn-main-weight',
            fontstyleVar: '--btn-main-fontstyle',
            defaultBtn: '#C62828',
            defaultText: '#ffffff',
            defaultSize: 'medium',
            defaultStyle: 'bold'
        },
        {
            id: 'sub',
            title: 'Кнопки 2 уровня',
            btnVar: '--btn-sub',
            textVar: '--btn-sub-text',
            sizeVar: '--btn-sub-size',
            weightVar: '--btn-sub-weight',
            fontstyleVar: '--btn-sub-fontstyle',
            defaultBtn: '#3A6EA5',
            defaultText: '#ffffff',
            defaultSize: 'medium',
            defaultStyle: 'bold'
        },
        {
            id: 'child',
            title: 'Кнопки 3 уровня',
            btnVar: '--btn-child',
            textVar: '--btn-child-text',
            sizeVar: '--btn-child-size',
            weightVar: '--btn-child-weight',
            fontstyleVar: '--btn-child-fontstyle',
            defaultBtn: '#2E7D32',
            defaultText: '#ffffff',
            defaultSize: 'medium',
            defaultStyle: 'bold'
        }
    ];

    const SIZES = {
        large: 20,
        medium: 18,
        small: 16
    };

    const STYLES = {
        normal: { weight: 400, style: 'normal' },
        bold:   { weight: 700, style: 'normal' },
        italic: { weight: 400, style: 'italic' }
    };

    function defaultState() {
        return {
            theme: 'light',
            groups: {
                main: {
                    btnColor: GROUPS[0].defaultBtn,
                    textColor: GROUPS[0].defaultText,
                    textStyle: GROUPS[0].defaultStyle,
                    fontSize: GROUPS[0].defaultSize
                },
                sub: {
                    btnColor: GROUPS[1].defaultBtn,
                    textColor: GROUPS[1].defaultText,
                    textStyle: GROUPS[1].defaultStyle,
                    fontSize: GROUPS[1].defaultSize
                },
                child: {
                    btnColor: GROUPS[2].defaultBtn,
                    textColor: GROUPS[2].defaultText,
                    textStyle: GROUPS[2].defaultStyle,
                    fontSize: GROUPS[2].defaultSize
                }
            }
        };
    }

    let state = loadState();

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            const parsed = JSON.parse(raw);
            const base = defaultState();
            return {
                theme: parsed.theme === 'dark' ? 'dark' : 'light',
                groups: {
                    main: Object.assign({}, base.groups.main, parsed.groups && parsed.groups.main),
                    sub:  Object.assign({}, base.groups.sub,  parsed.groups && parsed.groups.sub),
                    child:Object.assign({}, base.groups.child,parsed.groups && parsed.groups.child)
                }
            };
        } catch (e) {
            return defaultState();
        }
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
    }

    function applyState() {
        document.body.classList.toggle('dark-theme', state.theme === 'dark');

        GROUPS.forEach(g => {
            const gs = state.groups[g.id];
            const style = STYLES[gs.textStyle] || STYLES.normal;
            const sizePx = SIZES[gs.fontSize] || SIZES.large;

            const root = document.documentElement;
            root.style.setProperty(g.btnVar, gs.btnColor);
            root.style.setProperty(g.textVar, gs.textColor);
            root.style.setProperty(g.sizeVar, sizePx + 'px');
            root.style.setProperty(g.weightVar, String(style.weight));
            root.style.setProperty(g.fontstyleVar, style.style);
        });
    }

    function buildSettingsModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'settings-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-scroll-area">
                    <div class="modal-header">Настройки</div>

                    <div class="settings-section">
                        <div class="settings-section-title">Тема</div>
                        <div class="settings-theme-toggle">
                            <button type="button" class="settings-theme-btn" data-theme="light">Светлая</button>
                            <button type="button" class="settings-theme-btn" data-theme="dark">Тёмная</button>
                        </div>
                    </div>

                    ${GROUPS.map(g => `
                        <div class="settings-section" data-group="${g.id}">
                            <div class="settings-section-title">${g.title}</div>

                            <div class="settings-row">
                                <span class="settings-label">Кнопка</span>
                                <button type="button" class="settings-palette-btn" data-palette-for="${g.id}:btn">
                                    <span class="swatch" data-swatch-for="${g.id}:btn"></span>
                                </button>
                            </div>

                            <div class="settings-row">
                                <span class="settings-label">Текст</span>
                                <button type="button" class="settings-palette-btn" data-palette-for="${g.id}:text">
                                    <span class="swatch" data-swatch-for="${g.id}:text"></span>
                                </button>
                            </div>

                            <div class="settings-palette-popup" data-popup-for="${g.id}">
                                <div class="settings-swatches" data-swatches-for="${g.id}"></div>
                                <div class="settings-text-styles" data-styles-for="${g.id}">
                                    <button type="button" class="settings-text-style-btn" data-style="normal">Обычный</button>
                                    <button type="button" class="settings-text-style-btn bold" data-style="bold">Жирный</button>
                                    <button type="button" class="settings-text-style-btn italic" data-style="italic">Курсив</button>
                                </div>
                                <div class="settings-font-sizes" data-sizes-for="${g.id}">
                                    <button type="button" class="settings-font-size-btn" data-size="large">Крупный</button>
                                    <button type="button" class="settings-font-size-btn" data-size="medium">Средний</button>
                                    <button type="button" class="settings-font-size-btn" data-size="small">Мелкий</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}

                    <button type="button" class="settings-reset-btn" id="settings-reset-btn">Сбросить настройки</button>
                </div>
                <button type="button" class="modal-close-btn" id="settings-close-btn">Закрыть</button>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }

    function fillSwatches() {
        document.querySelectorAll('.settings-swatches').forEach(container => {
            container.innerHTML = '';
            PALETTE.forEach(color => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'settings-swatch';
                b.style.background = color;
                b.dataset.color = color;
                b.title = color;
                container.appendChild(b);
            });
        });
    }

    function syncUI() {
        document.querySelectorAll('.settings-theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === state.theme);
        });

        GROUPS.forEach(g => {
            const gs = state.groups[g.id];

            const swBtn = document.querySelector(`[data-swatch-for="${g.id}:btn"]`);
            const swText = document.querySelector(`[data-swatch-for="${g.id}:text"]`);
            if (swBtn) swBtn.style.background = gs.btnColor;
            if (swText) swText.style.background = gs.textColor;

            const stylesWrap = document.querySelector(`[data-styles-for="${g.id}"]`);
            if (stylesWrap) {
                stylesWrap.querySelectorAll('.settings-text-style-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.style === gs.textStyle);
                });
            }

            const sizesWrap = document.querySelector(`[data-sizes-for="${g.id}"]`);
            if (sizesWrap) {
                sizesWrap.querySelectorAll('.settings-font-size-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.size === gs.fontSize);
                });
            }
        });
    }

    // ------- Открытие/закрытие с историей -------
    function openModal() {
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        syncUI();
        modal.style.display = 'flex';

        // Закрыть открытые попапы палитры
        modal.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));

        // Добавить запись в историю, чтобы «Назад» закрывал модалку
        if (!modal.dataset.historyPushed) {
            modal.dataset.historyPushed = '1';
            history.pushState(
                { page: 'settings-modal', scrollKey: null },
                '',
                location.pathname + location.search + '#settings'
            );
        }
    }

    function closeModal(fromBack) {
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        modal.style.display = 'none';
        document.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));

        if (modal.dataset.historyPushed) {
            delete modal.dataset.historyPushed;
            if (!fromBack) {
                // Закрыли кнопкой «Закрыть» — убираем запись из истории
                history.back();
            }
        }
    }

    function positionPopup(popup, btn) {
        popup.classList.remove('open');
        popup.style.left = '';
        popup.style.right = '';

        const rect = btn.getBoundingClientRect();
        const modalContent = popup.closest('.modal-content');
        const modalRect = modalContent.getBoundingClientRect();

        popup.classList.add('open');

        const popupRect = popup.getBoundingClientRect();
        const overflowRight = popupRect.right > modalRect.right - 8;
        const overflowLeft = popupRect.left < modalRect.left + 8;

        if (overflowRight && !overflowLeft) {
            popup.style.right = (modalRect.right - rect.right) + 'px';
            popup.style.left = 'auto';
        } else if (overflowLeft) {
            popup.style.left = (rect.left - modalRect.left) + 'px';
            popup.style.right = 'auto';
        }
    }

    function init() {
        const modal = buildSettingsModal();
        fillSwatches();

        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) settingsBtn.addEventListener('click', openModal);

        const closeBtn = document.getElementById('settings-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => closeModal(false));

        // Клик по фону НЕ закрывает модалку (по требованию) — обработчик убран.
        // Клик вне попапа палитры (но внутри модалки) — закрывает попап.
        modal.addEventListener('click', (e) => {
            if (!e.target.closest('.settings-palette-popup') &&
                !e.target.closest('.settings-palette-btn')) {
                modal.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));
            }
        });

        modal.querySelectorAll('.settings-theme-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                state.theme = btn.dataset.theme;
                saveState();
                applyState();
                syncUI();
            });
        });

        modal.querySelectorAll('.settings-palette-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const [groupId, type] = btn.dataset.paletteFor.split(':');
                const popup = modal.querySelector(`[data-popup-for="${groupId}"]`);
                if (!popup) return;

                popup.dataset.targetType = type;

                const isOpen = popup.classList.contains('open');
                modal.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));

                if (!isOpen) {
                    const showStyleBlock = (type === 'text');
                    const stylesEl = popup.querySelector('.settings-text-styles');
                    const sizesEl = popup.querySelector('.settings-font-sizes');
                    if (stylesEl) stylesEl.style.display = showStyleBlock ? '' : 'none';
                    if (sizesEl) sizesEl.style.display = showStyleBlock ? '' : 'none';

                    positionPopup(popup, btn);
                }
            });
        });

        modal.querySelectorAll('.settings-swatches').forEach(container => {
            container.addEventListener('click', (e) => {
                const sw = e.target.closest('.settings-swatch');
                if (!sw) return;
                const groupId = container.dataset.swatchesFor;
                const popup = container.closest('.settings-palette-popup');
                const targetType = (popup && popup.dataset.targetType) || 'btn';
                const color = sw.dataset.color;

                if (targetType === 'btn') state.groups[groupId].btnColor = color;
                else state.groups[groupId].textColor = color;

                saveState();
                applyState();
                syncUI();
                if (popup) popup.classList.remove('open');
            });
        });

        modal.querySelectorAll('.settings-text-styles').forEach(container => {
            container.addEventListener('click', (e) => {
                const btn = e.target.closest('.settings-text-style-btn');
                if (!btn) return;
                const groupId = container.dataset.stylesFor;
                state.groups[groupId].textStyle = btn.dataset.style;
                saveState();
                applyState();
                syncUI();
            });
        });

        modal.querySelectorAll('.settings-font-sizes').forEach(container => {
            container.addEventListener('click', (e) => {
                const btn = e.target.closest('.settings-font-size-btn');
                if (!btn) return;
                const groupId = container.dataset.sizesFor;
                state.groups[groupId].fontSize = btn.dataset.size;
                saveState();
                applyState();
                syncUI();
            });
        });

        const resetBtn = document.getElementById('settings-reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                state = defaultState();
                saveState();
                applyState();
                syncUI();
            });
        }

        // Обработка системной кнопки «Назад» (popstate):
        // если модалка настроек открыта — закрыть её (без повторного history.back).
        window.addEventListener('popstate', () => {
            const m = document.getElementById('settings-modal');
            if (!m) return;
            if (m.style.display === 'flex') {
                closeModal(true);
            }
        });

        applyState();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
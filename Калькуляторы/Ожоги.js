document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // ==========================================
    // ДАННЫЕ: возрастные группы, зоны и проценты
    // Третий элемент — уникальный ключ части
    // ==========================================
    const BURN_DATA = [
        {
            id: "0-1", label: "От 0 до 1 года",
            groups: {
                "Голова": [["голова спереди", 9.5, "head_f"], ["голова сзади", 9.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 2.25, "l_th_f"], ["бедро сзади", 2.25, "l_th_b"], ["голень спереди", 3.5, "l_ca_f"], ["голень сзади", 3.5, "l_ca_b"], ["стопа", 2.5, "l_foot"]],
                "Правая нога": [["бедро спереди", 2.25, "r_th_f"], ["бедро сзади", 2.25, "r_th_b"], ["голень спереди", 3.5, "r_ca_f"], ["голень сзади", 3.5, "r_ca_b"], ["стопа", 2.5, "r_foot"]]
            }
        },
        {
            id: "1-4", label: "От 1 года до 4 лет",
            groups: {
                "Голова": [["голова спереди", 8.5, "head_f"], ["голова сзади", 8.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 3.25, "l_th_f"], ["бедро сзади", 3.25, "l_th_b"], ["голень спереди", 3.25, "l_ca_f"], ["голень сзади", 3.25, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 3.25, "r_th_f"], ["бедро сзади", 3.25, "r_th_b"], ["голень спереди", 3.25, "r_ca_f"], ["голень сзади", 3.25, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "5-9", label: "От 5 лет до 9 лет",
            groups: {
                "Голова": [["голова спереди", 6.5, "head_f"], ["голова сзади", 6.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 3.5, "l_ca_f"], ["голень сзади", 3.5, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 3.5, "r_ca_f"], ["голень сзади", 3.5, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "10-15", label: "От 10 до 15 лет",
            groups: {
                "Голова": [["голова спереди", 4, "head_f"], ["голова сзади", 4, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 9, "chest_f"], ["грудная клетка сзади", 9, "chest_b"], ["живот", 9, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1, "l_hand_f"], ["кисть тыл", 1, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1, "r_hand_f"], ["кисть тыл", 1, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 4, "l_ca_f"], ["голень сзади", 4, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 4, "r_ca_f"], ["голень сзади", 4, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "adult", label: "От 15 лет и взрослые",
            groups: {
                "Голова": [["голова спереди", 3.5, "head_f"], ["голова сзади", 3.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 9, "chest_f"], ["грудная клетка сзади", 9, "chest_b"], ["живот", 9, "abdomen"], ["поясница", 5, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1, "l_hand_f"], ["кисть тыл", 1, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1, "r_hand_f"], ["кисть тыл", 1, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 4, "l_ca_f"], ["голень сзади", 4, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 4, "r_ca_f"], ["голень сзади", 4, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        }
    ];

    const GROUP_ORDER = ["Голова", "Туловище", "Левая рука", "Правая рука", "Левая нога", "Правая нога"];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Площадь ожогов';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    /* Контейнер отвязывается от потока страницы (fixed) при выборе возраста */
                    .burn-container { display: flex; flex-direction: column; overflow: hidden; background: var(--panel-bg); z-index: 500; }
                    /* Весь верхний блок закреплен: селект + зоны + итог + сброс */
                    .burn-top { flex-shrink: 0; padding-bottom: 4px; }
                    .burn-age-select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid var(--panel-border); background: var(--panel-bg); color: var(--text-color); font-size: 15px; font-weight: 500; outline: none; margin-bottom: 6px; }
                    .burn-zones-col { display: flex; flex-direction: column; gap: 6px; }
                    .burn-region { display: flex; justify-content: space-between; align-items: center; background: var(--panel-sub-bg); border: 1px solid var(--panel-border); border-radius: 8px; padding: 5px 10px; gap: 6px; }
                    .burn-region-name { font-size: 17px; font-weight: bold; color: var(--text-color); }
                    .burn-region-sum { font-size: 12px; color: var(--text-color); opacity: 0.7; margin-left: 4px; font-weight: normal; }
                    .burn-select-btn { background: var(--btn-main); color: #fff; border: none; border-radius: 6px; padding: 8px 12px; font-size: 13px; font-weight: bold; white-space: nowrap; cursor: pointer; flex-shrink: 0; }
                    .burn-total-box { display: flex; justify-content: space-between; align-items: center; padding: 10px 15px; background: var(--panel-sub-bg); border-radius: 8px; border: 1px solid var(--panel-border); font-size: 18px; font-weight: bold; color: var(--text-color); margin-top: 6px; }
                    .burn-reset-btn { margin-top: 6px; width: 100%; padding: 10px; border: none; border-radius: 8px; font-size: 14px; font-weight: bold; background: var(--panel-sub-bg); color: var(--text-color); cursor: pointer; }
                    /* Скроллится только список выбранных */
                    .burn-bottom { flex: 1; min-height: 0; overflow-y: auto; padding-top: 6px; -webkit-overflow-scrolling: touch; }
                    .burn-selected-text { font-size: 13px; color: var(--text-color); line-height: 1.5; white-space: pre-wrap; padding-bottom: 10px; }
                    /* Модальное окно выбора: карточка по центру */
                    .burn-overlay { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.45); z-index: 10000; justify-content: center; align-items: center; padding: 20px; }
                    .burn-overlay.open { display: flex; }
                    .burn-sheet { width: 100%; max-width: 440px; max-height: 75vh; background: var(--panel-bg); border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,0.35); display: flex; flex-direction: column; overflow: hidden; }
                    .burn-sheet-title { padding: 14px 16px 8px; font-size: 16px; font-weight: bold; color: var(--text-color); text-align: center; flex-shrink: 0; }
                    .burn-sheet-list { overflow-y: auto; padding: 0 6px; -webkit-overflow-scrolling: touch; }
                    .burn-sheet-item { display: flex; align-items: center; gap: 12px; padding: 13px 10px; border-bottom: 1px solid var(--panel-border); font-size: 15px; color: var(--text-color); cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
                    .burn-sheet-item input { width: 20px; height: 20px; flex-shrink: 0; }
                    .burn-sheet-ok { margin: 10px; padding: 12px; background: var(--btn-main); color: #fff; border: none; border-radius: 8px; font-size: 15px; font-weight: bold; cursor: pointer; flex-shrink: 0; }
                </style>

                <div class="burn-container">
                    <div class="burn-top">
                        <select class="burn-age-select" id="burn-age">
                            <option value="" disabled selected>Выберите возраст</option>
                            <option value="0-1">От 0 до 1 года</option>
                            <option value="1-4">От 1 года до 4 лет</option>
                            <option value="5-9">От 5 лет до 9 лет</option>
                            <option value="10-15">От 10 до 15 лет</option>
                            <option value="adult">От 15 лет и взрослые</option>
                        </select>

                        <div class="burn-zones-col" id="burn-zones-col" style="display: none;"></div>

                        <div class="burn-total-box" id="burn-total-box" style="display: none;">
                            Общая площадь: <span id="burn-total-val">0</span> %
                        </div>

                        <button type="button" class="burn-reset-btn" id="burn-reset-btn" style="display: none;">Сбросить выбор</button>
                    </div>

                    <div class="burn-bottom" id="burn-bottom" style="display: none;">
                        <div class="burn-selected-text" id="burn-selected-list"></div>
                    </div>
                </div>

                <div class="burn-overlay" id="burn-overlay">
                    <div class="burn-sheet">
                        <div class="burn-sheet-title" id="burn-sheet-title"></div>
                        <div class="burn-sheet-list" id="burn-sheet-list"></div>
                        <button type="button" class="burn-sheet-ok" id="burn-sheet-ok">ОК</button>
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const cont = document.querySelector('.burn-container');
                const ageSelect = document.getElementById('burn-age');
                const zonesCol = document.getElementById('burn-zones-col');
                const totalBox = document.getElementById('burn-total-box');
                const bottomEl = document.getElementById('burn-bottom');
                const totalEl = document.getElementById('burn-total-val');
                const listEl = document.getElementById('burn-selected-list');
                const resetBtn = document.getElementById('burn-reset-btn');
                const overlay = document.getElementById('burn-overlay');
                const sheetTitle = document.getElementById('burn-sheet-title');
                const sheetList = document.getElementById('burn-sheet-list');
                const sheetOk = document.getElementById('burn-sheet-ok');

                let selectedZones = new Set();
                let activeGroupName = null;

                // Отвязываем контейнер от потока страницы: фиксируем на месте
                // (от верха видимой области до низа экрана), чтобы зоны не скролились
                function fixateContainer() {
                    if (!cont || cont.dataset.fixed) return;
                    const r = cont.getBoundingClientRect();
                    cont.dataset.fixed = '1';
                    cont.style.position = 'fixed';
                    cont.style.top = Math.max(r.top, 0) + 'px';
                    cont.style.left = r.left + 'px';
                    cont.style.width = r.width + 'px';
                    cont.style.bottom = '0';
                    cont.style.height = 'auto';
                }

                function getData() {
                    return BURN_DATA.find(g => g.id === ageSelect.value) || null;
                }

                function fmt(v) {
                    return (Math.round(v * 100) / 100).toString().replace('.', ',');
                }

                // ---------- Фиксированные зоны ----------
                function renderZones() {
                    const data = getData();
                    if (!data) return;
                    zonesCol.innerHTML = '';

                    GROUP_ORDER.forEach(gName => {
                        const parts = data.groups[gName];
                        const wrap = document.createElement('div');
                        wrap.className = 'burn-region';

                        const selNow = parts.filter(p => selectedZones.has(p[2]));
                        const sumNow = selNow.reduce((s, p) => s + p[1], 0);

                        wrap.innerHTML =
                            '<span class="burn-region-name">' + gName +
                                (sumNow > 0 ? ' <span class="burn-region-sum">(' + fmt(sumNow) + '%)</span>' : '') +
                            '</span>' +
                            '<button type="button" class="burn-select-btn">Выбрать ▾</button>';

                        wrap.querySelector('.burn-select-btn').addEventListener('click', () => {
                            openSheet(gName);
                        });

                        zonesCol.appendChild(wrap);
                    });
                }

                // ---------- Модальное окно выбора ----------
                function openSheet(gName) {
                    const data = getData();
                    if (!data) return;
                    activeGroupName = gName;
                    const parts = data.groups[gName];

                    sheetTitle.textContent = gName;
                    sheetList.innerHTML = parts.map(p =>
                        '<div class="burn-sheet-item" data-part="' + p[2] + '">' +
                            '<input type="checkbox" data-part="' + p[2] + '"' +
                            (selectedZones.has(p[2]) ? ' checked' : '') + '>' +
                            '<span>' + p[0] + ' — ' + fmt(p[1]) + '%</span>' +
                        '</div>'
                    ).join('');

                    sheetList.querySelectorAll('.burn-sheet-item').forEach(row => {
                        row.addEventListener('click', (e) => {
                            if (e.target.tagName === 'INPUT') return;
                            const cb = row.querySelector('input');
                            cb.checked = !cb.checked;
                            applySheetChanges();
                        });
                    });
                    sheetList.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                        cb.addEventListener('change', applySheetChanges);
                    });

                    overlay.classList.add('open');
                }

                function applySheetChanges() {
                    const data = getData();
                    if (!data || !activeGroupName) return;
                    sheetList.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                        const key = cb.dataset.part;
                        if (cb.checked) selectedZones.add(key);
                        else selectedZones.delete(key);
                    });
                    renderZones();
                    updateTotal();
                }

                function closeSheet() {
                    overlay.classList.remove('open');
                    activeGroupName = null;
                }

                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) closeSheet();
                });

                sheetOk.addEventListener('click', closeSheet);

                // ---------- Итоги ----------
                function updateTotal() {
                    const data = getData();
                    if (!data) return;

                    let total = 0;
                    let lines = '';

                    GROUP_ORDER.forEach(gName => {
                        const parts = data.groups[gName];
                        const sel = parts.filter(p => selectedZones.has(p[2]));
                        if (!sel.length) return;
                        const gsum = sel.reduce((s, p) => s + p[1], 0);
                        total += gsum;
                        lines += gName + ' (' + fmt(gsum) + '%):\n';
                        sel.forEach(p => { lines += '  — ' + p[0] + ' — ' + fmt(p[1]) + '%\n'; });
                    });

                    totalEl.textContent = fmt(Math.round(total * 100) / 100);
                    listEl.textContent = lines;
                }

                function showCalc(show) {
                    zonesCol.style.display = show ? 'flex' : 'none';
                    totalBox.style.display = show ? 'flex' : 'none';
                    resetBtn.style.display = show ? 'block' : 'none';
                    bottomEl.style.display = show ? 'block' : 'none';
                }

                ageSelect.addEventListener('change', () => {
                    selectedZones.clear();
                    fixateContainer();
                    if (ageSelect.value) {
                        showCalc(true);
                        renderZones();
                        updateTotal();
                    } else {
                        showCalc(false);
                        zonesCol.innerHTML = '';
                        listEl.textContent = '';
                        totalEl.textContent = '0';
                    }
                });

                resetBtn.addEventListener('click', () => {
                    selectedZones.clear();
                    renderZones();
                    updateTotal();
                });
            };

            window.openCalculatorPage('Площадь ожогов', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

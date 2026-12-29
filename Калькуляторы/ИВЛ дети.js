document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // =========================================================
    // ДАННЫЕ ИВЛ У ДЕТЕЙ
    // Источник: скриншоты таблиц (Размеры эндотрахеальных трубок,
    // Параметры ИВЛ детей по возрасту, Параметры ИВЛ детей по весу)
    // =========================================================

    // 1. Размеры эндотрахеальных трубок (выбор по возрасту)
    const tubeData = {
        "t1": {
            label: "Новорожденные (вес < 0.7 кг)",
            values: {
                "Вес": "< 0.7 кг",
                "Внутренний диаметр": "2.0 мм",
                "Глубина введения": "5 см",
                "Катетер для аспирации": "6"
            }
        },
        "t2": {
            label: "Новорожденные (вес < 1 кг)",
            values: {
                "Вес": "< 1 кг",
                "Внутренний диаметр": "2.5 мм",
                "Глубина введения": "5.5 см",
                "Катетер для аспирации": "6"
            }
        },
        "t3": {
            label: "Новорожденные (вес 2 кг)",
            values: {
                "Вес": "2 кг",
                "Внутренний диаметр": "3.0 мм",
                "Глубина введения": "6 см",
                "Катетер для аспирации": "7"
            }
        },
        "t4": {
            label: "Новорожденные (вес 3 кг)",
            values: {
                "Вес": "3 кг",
                "Внутренний диаметр": "3.0 мм",
                "Глубина введения": "8.5 см",
                "Катетер для аспирации": "7"
            }
        },
        "t5": {
            label: "Новорожденные (вес 3.5 кг)",
            values: {
                "Вес": "3.5 кг",
                "Внутренний диаметр": "3.5 мм",
                "Глубина введения": "9 см",
                "Катетер для аспирации": "8"
            }
        },
        "t6": {
            label: "6 месяцев",
            values: {
                "Вес": "6 кг",
                "Внутренний диаметр": "3.5 мм",
                "Глубина введения": "10 см",
                "Катетер для аспирации": "8"
            }
        },
        "t7": {
            label: "1 год",
            values: {
                "Вес": "10 кг",
                "Внутренний диаметр": "4.0 мм",
                "Глубина введения": "11 см",
                "Катетер для аспирации": "8"
            }
        },
        "t8": {
            label: "2 года",
            values: {
                "Вес": "12 кг",
                "Внутренний диаметр": "4.5 мм",
                "Глубина введения": "12 см",
                "Катетер для аспирации": "8"
            }
        },
        "t9": {
            label: "3 года",
            values: {
                "Вес": "14 кг",
                "Внутренний диаметр": "4.5 мм",
                "Глубина введения": "13 см",
                "Катетер для аспирации": "8"
            }
        },
        "t10": {
            label: "4 года",
            values: {
                "Вес": "16 кг",
                "Внутренний диаметр": "5.0 мм",
                "Глубина введения": "14 см",
                "Катетер для аспирации": "10"
            }
        },
        "t11": {
            label: "6 лет",
            values: {
                "Вес": "20 кг",
                "Внутренний диаметр": "5.5 мм",
                "Глубина введения": "15 см",
                "Катетер для аспирации": "10"
            }
        },
        "t12": {
            label: "8 лет",
            values: {
                "Вес": "24 кг",
                "Внутренний диаметр": "6.0 мм",
                "Глубина введения": "16 см",
                "Катетер для аспирации": "10"
            }
        },
        "t13": {
            label: "10 лет",
            values: {
                "Вес": "30 кг",
                "Внутренний диаметр": "6.5 мм",
                "Глубина введения": "17 см",
                "Катетер для аспирации": "12"
            }
        },
        "t14": {
            label: "12 лет",
            values: {
                "Вес": "38 кг",
                "Внутренний диаметр": "7.0 мм",
                "Глубина введения": "18 см",
                "Катетер для аспирации": "12"
            }
        },
        "t15": {
            label: "13-14 лет",
            values: {
                "Вес": "50 кг",
                "Внутренний диаметр": "7.5 мм",
                "Глубина введения": "19 см",
                "Катетер для аспирации": "12"
            }
        }
    };

    // 2. Параметры ИВЛ по возрасту
    const ventAgeData = {
        "a1":  { label: "1 месяц",   values: { "МОБ": "1.6", "ДО": "30",  "ЧД": "48", "Размер трубки": "3.0 - 3.5" } },
        "a2":  { label: "6 месяцев", values: { "МОБ": "2",   "ДО": "54",  "ЧД": "40", "Размер трубки": "3.5 - 4.0" } },
        "a3":  { label: "1 год",     values: { "МОБ": "2.7", "ДО": "70",  "ЧД": "35", "Размер трубки": "4.0 - 4.5" } },
        "a4":  { label: "2 года",    values: { "МОБ": "3",   "ДО": "84",  "ЧД": "36", "Размер трубки": "4.5 - 5.0" } },
        "a5":  { label: "3 года",    values: { "МОБ": "3.4", "ДО": "114", "ЧД": "30", "Размер трубки": "4.5 - 5.0" } },
        "a6":  { label: "4 года",    values: { "МОБ": "3.5", "ДО": "122", "ЧД": "29", "Размер трубки": "5.0 - 5.5" } },
        "a7":  { label: "5 лет",     values: { "МОБ": "3.6", "ДО": "148", "ЧД": "27", "Размер трубки": "5.0 - 5.5" } },
        "a8":  { label: "6 лет",     values: { "МОБ": "3.7", "ДО": "165", "ЧД": "26", "Размер трубки": "5.5" } },
        "a9":  { label: "7 лет",     values: { "МОБ": "3.8", "ДО": "181", "ЧД": "25", "Размер трубки": "5.5" } },
        "a10": { label: "8 лет",     values: { "МОБ": "3.9", "ДО": "197", "ЧД": "25", "Размер трубки": "5.5" } },
        "a11": { label: "9 лет",     values: { "МОБ": "4",   "ДО": "229", "ЧД": "22", "Размер трубки": "6.0" } },
        "a12": { label: "10 лет",    values: { "МОБ": "4.3", "ДО": "230", "ЧД": "21", "Размер трубки": "6.5" } },
        "a13": { label: "11 лет",    values: { "МОБ": "4.5", "ДО": "273", "ЧД": "20", "Размер трубки": "6.5" } },
        "a14": { label: "12 лет",    values: { "МОБ": "5",   "ДО": "312", "ЧД": "19", "Размер трубки": "6.6" } },
        "a15": { label: "13 лет",    values: { "МОБ": "5.9", "ДО": "351", "ЧД": "18", "Размер трубки": "6.5" } },
        "a16": { label: "14 лет",    values: { "МОБ": "6",   "ДО": "374", "ЧД": "17", "Размер трубки": "7.0" } },
        "a17": { label: "15 лет",    values: { "МОБ": "6",   "ДО": "390", "ЧД": "15", "Размер трубки": "7.5 - 8.0" } }
    };

    // 3. Параметры ИВЛ по весу
    const ventWeightData = {
        "w1":  { label: "4.5 кг",   values: { "МОБ": "1.6", "ДО": "30",  "ЧД": "48", "Размер трубки": "3.0-3.5" } },
        "w2":  { label: "7.5 кг",   values: { "МОБ": "2",   "ДО": "54",  "ЧД": "40", "Размер трубки": "3.5-4.0" } },
        "w3":  { label: "10-11 кг", values: { "МОБ": "2.7", "ДО": "70",  "ЧД": "35", "Размер трубки": "4.0-4.5" } },
        "w4":  { label: "12-14 кг", values: { "МОБ": "3",   "ДО": "84",  "ЧД": "36", "Размер трубки": "4.5-5.0" } },
        "w5":  { label: "15-18 кг", values: { "МОБ": "3.4", "ДО": "114", "ЧД": "30", "Размер трубки": "4.5-5.0" } },
        "w6":  { label: "19-22 кг", values: { "МОБ": "3.6", "ДО": "148", "ЧД": "27", "Размер трубки": "5.0-5.5" } },
        "w7":  { label: "23-24 кг", values: { "МОБ": "3.8", "ДО": "181", "ЧД": "25", "Размер трубки": "5.5" } },
        "w8":  { label: "25 кг",    values: { "МОБ": "3.9", "ДО": "197", "ЧД": "25", "Размер трубки": "5.5" } },
        "w9":  { label: "26-30 кг", values: { "МОБ": "4",   "ДО": "229", "ЧД": "22", "Размер трубки": "6.0" } },
        "w10": { label: "31-40 кг", values: { "МОБ": "4.5", "ДО": "273", "ЧД": "20", "Размер трубки": "6.5" } },
        "w11": { label: "41 кг",    values: { "МОБ": "5",   "ДО": "312", "ЧД": "19", "Размер трубки": "6.5" } },
        "w12": { label: "43 кг",    values: { "МОБ": "5.9", "ДО": "351", "ЧД": "18", "Размер трубки": "6.5" } },
        "w13": { label: "45 кг",    values: { "МОБ": "6",   "ДО": "374", "ЧД": "17", "Размер трубки": "7.0" } },
        "w14": { label: "50 кг",    values: { "МОБ": "6",   "ДО": "390", "ЧД": "15", "Размер трубки": "8.0" } }
    };

    // Наполнение второго селекта в зависимости от первого выбора
    const subSelects = {
        "tubes":  { data: tubeData,       placeholder: "Выберите возраст" },
        "age":    { data: ventAgeData,    placeholder: "Выберите возраст" },
        "weight": { data: ventWeightData, placeholder: "Выберите вес" }
    };

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'ИВЛ у детей';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .ivl-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .ivl-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 2px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .ivl-subtitle {
                        font-size: 13px !important;
                        text-align: center;
                        color: var(--text-color);
                        opacity: 0.75;
                        margin: -2px 0 2px 0;
                        line-height: 1.3;
                    }
                    .ivl-select {
                        width: 100% !important;
                        padding: 10px !important;
                        font-size: 15px !important;
                        border-radius: 8px;
                        border: 1px solid var(--panel-border);
                        background-color: var(--panel-bg);
                        color: var(--text-color);
                        appearance: none;
                        -webkit-appearance: none;
                        background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23222222%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
                        background-repeat: no-repeat;
                        background-position: right 10px center;
                        background-size: 10px;
                        font-weight: 500;
                    }
                    .ivl-results {
                        display: none;
                        flex-direction: column;
                        gap: 8px;
                        margin-top: 6px;
                        padding: 15px;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 8px;
                    }
                    .ivl-res-item {
                        font-size: 16px;
                        line-height: 1.4;
                        color: var(--text-color);
                        border-bottom: 1px dashed var(--panel-border);
                        padding-bottom: 8px;
                    }
                    .ivl-res-item:last-child {
                        border-bottom: none;
                        padding-bottom: 0;
                    }
                    .ivl-res-param {
                        font-weight: bold;
                        display: block;
                        margin-bottom: 2px;
                    }
                    .ivl-res-value {
                        display: block;
                    }
                </style>

                <div class="ivl-container">
                    <div class="ivl-title">ИВЛ у детей</div>
                    <div class="ivl-subtitle">Параметры вентиляции и размеры трубок</div>

                    <select class="ivl-select" id="ivl-mode-select">
                        <option value="" disabled selected>Выберите режим</option>
                        <option value="tubes">Размеры эндотрахеальных трубок</option>
                        <option value="age">Параметры ИВЛ по возрасту</option>
                        <option value="weight">Параметры ИВЛ по весу</option>
                    </select>

                    <select class="ivl-select" id="ivl-value-select" style="display:none;">
                    </select>

                    <div class="ivl-results" id="ivl-results-box">
                        <!-- Сюда подставляются показатели -->
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const modeSelect = document.getElementById('ivl-mode-select');
                const valueSelect = document.getElementById('ivl-value-select');
                const resBox = document.getElementById('ivl-results-box');

                // Первый селект: режим — заполняем второй селект
                modeSelect.addEventListener('change', () => {
                    const mode = subSelects[modeSelect.value];

                    resBox.style.display = 'none';
                    resBox.innerHTML = '';

                    if (!mode) {
                        valueSelect.style.display = 'none';
                        valueSelect.innerHTML = '';
                        return;
                    }

                    valueSelect.innerHTML =
                        '<option value="" disabled selected>' + mode.placeholder + '</option>' +
                        Object.entries(mode.data).map(([key, item]) =>
                            '<option value="' + key + '">' + item.label + '</option>'
                        ).join('');
                    valueSelect.style.display = 'block';
                });

                // Второй селект: значение — показываем показатели
                valueSelect.addEventListener('change', () => {
                    const mode = subSelects[modeSelect.value];
                    const data = mode ? mode.data[valueSelect.value] : null;

                    if (!data) {
                        resBox.style.display = 'none';
                        resBox.innerHTML = '';
                        return;
                    }

                    resBox.innerHTML =
                        '<div class="ivl-res-item">' +
                            '<span class="ivl-res-param">' + mode.placeholder.replace('Выберите ', '') + ':</span>' +
                            '<span class="ivl-res-value">' + data.label + '</span>' +
                        '</div>' +
                        Object.entries(data.values).map(([param, value]) =>
                            '<div class="ivl-res-item">' +
                                '<span class="ivl-res-param">' + param + ':</span>' +
                                '<span class="ivl-res-value">' + value + '</span>' +
                            '</div>'
                        ).join('');

                    resBox.style.display = 'flex';
                });
            };

            window.openCalculatorPage('ИВЛ у детей', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

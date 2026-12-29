document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные ОДН по Кассилю В.Л., 2004 г.
    const odnData = {
        "norm": {
            label: "Норма",
            values: {
                "Уровень сознания": "Ясное",
                "ЧДД": "12–16",
                "Цвет кожных покровов": "Обычной окраски",
                "ЧСС": "Норма",
                "АД": "Норма",
                "SpO₂ на фоне оксигенотерапии": "96–99"
            }
        },
        "odn1": {
            label: "ОДН I",
            values: {
                "Уровень сознания": "Ясное",
                "ЧДД": "14–20",
                "Цвет кожных покровов": "Бледность, умеренный цианоз",
                "ЧСС": "100–110",
                "АД": "Норма, умеренная гипертензия",
                "SpO₂ на фоне оксигенотерапии": "92–95"
            }
        },
        "odn2": {
            label: "ОДН II",
            values: {
                "Уровень сознания": "Может быть возбуждение, агрессивность",
                "ЧДД": "20–30",
                "Цвет кожных покровов": "Цианоз",
                "ЧСС": "110–120",
                "АД": "Умеренная гипертензия",
                "SpO₂ на фоне оксигенотерапии": "90–92"
            }
        },
        "odn3": {
            label: "ОДН III",
            values: {
                "Уровень сознания": "Спутанность, оглушение",
                "ЧДД": "30–40",
                "Цвет кожных покровов": "Выраженный цианоз",
                "ЧСС": "120–140",
                "АД": "Гипертензия",
                "SpO₂ на фоне оксигенотерапии": "85–90"
            }
        },
        "odn4": {
            label: "ОДН IV",
            values: {
                "Уровень сознания": "Гипоксическая кома, судороги, мидриаз",
                "ЧДД": "> 40, < 8",
                "Цвет кожных покровов": "«Мраморный цианоз»",
                "ЧСС": "> 140, или < 60, возможна аритмия",
                "АД": "Гипотензия",
                "SpO₂ на фоне оксигенотерапии": "< 85"
            }
        }
    };

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Острая дыхательная недостаточность';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .odn-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .odn-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 2px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .odn-subtitle {
                        font-size: 13px !important;
                        text-align: center;
                        color: var(--text-color);
                        opacity: 0.75;
                        margin: -2px 0 2px 0;
                        line-height: 1.3;
                    }
                    .odn-select {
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
                    .odn-results {
                        display: none;
                        flex-direction: column;
                        gap: 8px;
                        margin-top: 6px;
                        padding: 15px;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 8px;
                    }
                    .odn-res-item {
                        font-size: 16px;
                        line-height: 1.4;
                        color: var(--text-color);
                        border-bottom: 1px dashed var(--panel-border);
                        padding-bottom: 8px;
                    }
                    .odn-res-item:last-child {
                        border-bottom: none;
                        padding-bottom: 0;
                    }
                    .odn-res-param {
                        font-weight: bold;
                        display: block;
                        margin-bottom: 2px;
                    }
                    .odn-res-value {
                        display: block;
                    }
                </style>

                <div class="odn-container">
                    <div class="odn-title">Острая дыхательная недостаточность</div>
                    <div class="odn-subtitle">По Кассилю В.Л., 2004 г.</div>

                    <select class="odn-select" id="odn-select">
                        <option value="" disabled selected>Выберите степень</option>
                        <option value="norm">Норма</option>
                        <option value="odn1">ОДН I</option>
                        <option value="odn2">ОДН II</option>
                        <option value="odn3">ОДН III</option>
                        <option value="odn4">ОДН IV</option>
                    </select>

                    <div class="odn-results" id="odn-results-box">
                        <!-- Сюда подставляются показатели -->
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const select = document.getElementById('odn-select');
                const resBox = document.getElementById('odn-results-box');

                select.addEventListener('change', () => {
                    const data = odnData[select.value];

                    if (!data) {
                        resBox.style.display = 'none';
                        resBox.innerHTML = '';
                        return;
                    }

                    resBox.innerHTML = Object.entries(data.values).map(([param, value]) =>
                        '<div class="odn-res-item">' +
                            '<span class="odn-res-param">' + param + ':</span>' +
                            '<span class="odn-res-value">' + value + '</span>' +
                        '</div>'
                    ).join('');

                    resBox.style.display = 'flex';
                });
            };

            window.openCalculatorPage('ОДН', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

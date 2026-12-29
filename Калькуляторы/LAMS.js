document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные шкалы LAMS
    const strokeData = [
        {
            label: "Асимметрия лица",
            options: [
                { text: "Нет асимметрии или минимальная асимметрия лица", score: 0 },
                { text: "Частичный или полный паралич мимической мускулатуры в нижней трети лица с одной стороны или полное отсутствие движений мимической мускулатуры в верхних и нижних отделах лица с одной стороны", score: 1 }
            ]
        },
        {
            label: "Удержание рук",
            options: [
                { text: "Руки удерживаются под углом 90° или 45° без малейшего опускания", score: 0 },
                { text: "Одна рука медленно опускается, но производит некоторое сопротивление силе тяжести", score: 1 },
                { text: "Рука быстро падает без сопротивления силе тяжести", score: 2 }
            ]
        },
        {
            label: "Сжимание кисти",
            options: [
                { text: "Сжимает симметрично, сила не снижена", score: 0 },
                { text: "С одной стороны сжимает слабее", score: 1 },
                { text: "Не сжимает, движения в кисти отсутствуют или имеют место минимальные движения", score: 2 }
            ]
        }
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала LAMS (Инсульт)';
        
        btn.addEventListener('click', () => {
            
            // HTML-каркас с компактными стилями
            const contentHtml = `
                <style>
                    .lams-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .lams-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .lams-list {
                        display: flex;
                        flex-direction: column;
                        gap: 8px !important;
                    }
                    .lams-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 8px 10px !important;
                        gap: 10px !important;
                    }
                    .lams-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .lams-select-wrap {
                        width: 140px !important;
                        flex-shrink: 0;
                    }
                    .lams-select {
                        width: 100% !important;
                        padding: 4px 20px 4px 6px !important;
                        font-size: 12px !important;
                        height: 30px !important;
                        border-radius: 4px;
                        border: 1px solid var(--panel-border);
                        background-color: var(--panel-bg);
                        color: var(--text-color);
                        appearance: none;
                        -webkit-appearance: none;
                        background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23222222%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
                        background-repeat: no-repeat;
                        background-position: right 6px center;
                        background-size: 7px;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        overflow: hidden;
                    }
                    .lams-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .lams-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                </style>

                <div class="lams-container">
                    <div class="lams-title">Шкала LAMS (Инсульт)</div>
                    
                    <div class="lams-list" id="lams-rows-container"></div>
                    
                    <div class="calc-total-box lams-total">
                        Сумма баллов: <span id="lams-total-val">0</span>
                    </div>
                </div>
            `;

            // Логика инициализации
            const initCalculator = () => {
                const container = document.getElementById('lams-rows-container');
                const totalEl = document.getElementById('lams-total-val');
                
                container.innerHTML = '';

                strokeData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'lams-row';

                    const label = document.createElement('span');
                    label.className = 'lams-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'lams-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'lams-select';
                    select.id = `lams-select-${index}`;
                    
                    select.innerHTML = `<option value="0">—</option>` +
                        item.options.map(o => `<option value="${o.score}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'lams-score';
                    score.id = `lams-score-${index}`;
                    score.textContent = "0";

                    selectWrap.appendChild(select);
                    row.appendChild(label);
                    row.appendChild(selectWrap);
                    row.appendChild(score);
                    container.appendChild(row);

                    // Обработчик изменения
                    select.addEventListener('change', () => {
                        const currentVal = parseInt(select.value) || 0;
                        score.textContent = currentVal;
                        
                        // Считаем сумму
                        let total = 0;
                        strokeData.forEach((_, i) => {
                            const s = document.getElementById(`lams-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;
                    });
                });
            };

            // Открываем страницу калькулятора
            window.openCalculatorPage('Шкала LAMS', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
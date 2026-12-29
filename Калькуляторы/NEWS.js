document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные калькулятора NEWS
    const newsData = [
        {label:"Частота дыхания за 1 минуту", options:[{text:"≤8", value:3},{text:"9–11", value:1},{text:"12–20", value:0},{text:"21–24", value:2},{text:"≥25", value:3}]},
        {label:"Насыщение крови кислородом (SpO₂)", options:[{text:"≤91 %", value:3},{text:"92–93 %", value:2},{text:"94–95 %", value:1},{text:"≥96 %", value:0}]},
        {label:"Необходимость инсуффляции кислорода", options:[{text:"Да", value:1},{text:"Нет", value:0}]},
        {label:"Температура тела (°C)", options:[{text:"≤35,0", value:3},{text:"35,1 – 36,0", value:1},{text:"36,1 – 38,0", value:0},{text:"38,1 – 39,0", value:1},{text:"≥39,1", value:2}]},
        {label:"Систолическое АД", options:[{text:"≤90", value:3},{text:"91 – 100", value:2},{text:"101 – 110", value:1},{text:"111 – 219", value:0},{text:"≥220", value:3}]},
        {label:"Частота сердечных сокращений (ЧСС)", options:[{text:"≤40", value:3},{text:"41 – 50", value:1},{text:"51 – 90", value:0},{text:"91 – 110", value:1},{text:"111 – 130", value:2},{text:"≥131", value:3}]},
        {label:"Изменение уровня сознания", options:[{text:"Нет", value:0},{text:"Есть", value:3}]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала NEWS (ОРВИ, пневмония)';
        
        btn.addEventListener('click', () => {
            
            // HTML-каркас с компактными стилями
            const contentHtml = `
                <style>
                    .news-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .news-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .news-list {
                        display: flex;
                        flex-direction: column;
                        gap: 6px !important;
                    }
                    .news-row {
                        display: grid !important;
                        grid-template-columns: 1fr 130px auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 6px 10px !important;
                        gap: 10px !important;
                    }
                    .news-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .news-select-wrap {
                        width: 100% !important;
                        flex-shrink: 0;
                    }
                    .news-select {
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
                    .news-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .news-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                </style>

                <div class="news-container">
                    <div class="news-title">Протокол оценки тяжести состояния (NEWS)</div>
                    
                    <div class="news-list" id="news-rows-container"></div>
                    
                    <div class="calc-total-box news-total">
                        Сумма баллов: <span id="news-total-val">0</span>
                    </div>
                </div>
            `;

            // Логика инициализации
            const initCalculator = () => {
                const container = document.getElementById('news-rows-container');
                const totalEl = document.getElementById('news-total-val');
                
                container.innerHTML = '';

                newsData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'news-row';

                    const label = document.createElement('span');
                    label.className = 'news-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'news-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'news-select';
                    select.id = `news-select-${index}`;
                    
                    select.innerHTML = `<option value="0">Выберите...</option>` +
                        item.options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'news-score';
                    score.id = `news-score-${index}`;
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
                        newsData.forEach((_, i) => {
                            const s = document.getElementById(`news-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;
                    });
                });
            };

            // Открываем страницу калькулятора
            window.openCalculatorPage('Шкала NEWS', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
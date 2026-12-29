document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Оригинальные данные без сокращений
    const shoxData = [
        {label:"Одышка", options:[{text:"нет", value:0},{text:"при нагрузке", value:1},{text:"в покое", value:2}]},
        {label:"Изменился ли за последнюю неделю вес", options:[{text:"нет", value:0},{text:"увеличился", value:1}]},
        {label:"Жалобы на перебои в работе сердца", options:[{text:"нет", value:0},{text:"есть", value:1}]},
        {label:"В каком положении находится в постели", options:[{text:"горизонтальном", value:0},{text:"с приподнятым головным концом (2+ подушки)", value:1},{text:"с приподнятым головным концом (2+ подушки) плюс просыпается от удушья", value:2},{text:"сидя", value:3}]},
        {label:"Набухшие шейные вены", options:[{text:"нет", value:0},{text:"лежа", value:1},{text:"стоя", value:2}]},
        {label:"Хрипы в легких", options:[{text:"Нет", value:0},{text:"нижние отделы (до 1/3)", value:1},{text:"до лопаток (до 2/3)", value:2},{text:"над всей поверхностью легких", value:3}]},
        {label:"Наличие ритма галопа", options:[{text:"нет", value:0},{text:"есть", value:1}]},
        {label:"Печень", options:[{text:"не увеличена", value:0},{text:"увеличена до 5 см", value:1},{text:"увеличена более 5 см", value:2}]},
        {label:"Отеки", options:[{text:"нет", value:0},{text:"пастозность", value:1},{text:"отеки", value:2},{text:"анасарка", value:3}]},
        {label:"Уровень САД", options:[{text:">120", value:0},{text:"100–120", value:1},{text:"<100", value:2}]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала ШОКС (ХСН)'; // Добавлено (ХСН) для меню
        
        btn.addEventListener('click', () => {
            
            const contentHtml = `
                <style>
                    /* Точечные стили: уменьшаем шрифты и отступы, сохраняя текст */
                    .shox-compact-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 4px !important;
                    }
                    .shox-compact-title {
                        font-size: 16px !important;
                        font-weight: 800 !important; /* Жирный шрифт */
                        margin: 0 0 5px 0 !important; /* Уменьшенный отступ */
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .shox-compact-list {
                        display: flex;
                        flex-direction: column;
                        gap: 4px !important; /* Маленькое расстояние между строками */
                    }
                    .shox-compact-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 6px 10px !important;
                        gap: 8px !important;
                    }
                    .shox-compact-label {
                        font-size: 13px !important;
                        line-height: 1.1 !important;
                        font-weight: 400 !important;
                        color: var(--text-color);
                    }
                    .shox-compact-select-wrap {
                        width: 140px !important;
                        flex-shrink: 0;
                    }
                    .shox-compact-select {
                        width: 100% !important;
                        padding: 4px 20px 4px 6px !important;
                        font-size: 12px !important;
                        height: 28px !important;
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
                    .shox-compact-score {
                        font-size: 16px !important;
                        font-weight: 800;
                        width: 18px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .shox-compact-total {
                        padding: 10px 12px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                    }
                    .shox-compact-result {
                        padding: 10px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                        border-radius: 6px;
                    }
                </style>

                <div class="shox-compact-container">
                    <div class="shox-compact-title">Шкала оценки клинического состояния (ШОКС)</div>
                    
                    <div class="shox-compact-list" id="shox-rows-container"></div>
                    
                    <div class="calc-total-box shox-compact-total">
                        Сумма баллов: <span class="calc-total-value" id="shox-total-val">0</span>
                    </div>
                    
                    <div class="calc-result-box shox-compact-result" id="shox-result-box" style="display: none; text-align: center; font-weight: bold;">
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const container = document.getElementById('shox-rows-container');
                const totalEl = document.getElementById('shox-total-val');
                const resultBox = document.getElementById('shox-result-box');
                
                container.innerHTML = '';

                shoxData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'shox-compact-row';

                    const label = document.createElement('span');
                    label.className = 'shox-compact-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'shox-compact-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'shox-compact-select';
                    select.id = `shox-select-${index}`;
                    
                    select.innerHTML = `<option value="0">Выберите...</option>` +
                        item.options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'shox-compact-score';
                    score.id = `shox-score-${index}`;
                    score.textContent = "0";

                    selectWrap.appendChild(select);
                    row.appendChild(label);
                    row.appendChild(selectWrap);
                    row.appendChild(score);
                    container.appendChild(row);

                    select.addEventListener('change', () => {
                        const currentVal = parseInt(select.value) || 0;
                        score.textContent = currentVal;
                        
                        let total = 0;
                        shoxData.forEach((_, i) => {
                            const s = document.getElementById(`shox-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;

                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";
                        
                        if (total <= 3) { info = "I ФК по NYHA"; color = "#4CAF50"; }
                        else if (total <= 6) { info = "II ФК по NYHA"; color = "#FF9800"; }
                        else if (total <= 9) { info = "III ФК по NYHA"; color = "#F44336"; }
                        else { info = "IV ФК по NYHA"; color = "#B71C1C"; }
                        
                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    });
                });
            };

            window.openCalculatorPage('Шкала ШОКС', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
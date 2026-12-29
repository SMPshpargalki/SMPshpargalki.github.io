document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные шкалы Wells
    const wellsData = [
        { label: "Возраст старше 65 лет", score: 1 },
        { label: "Тромбоз глубоких вен или ТЭЛА в анамнезе", score: 3 },
        { label: "Хирургическое вмешательство или травма в течение 1 месяца", score: 2 },
        { label: "Активная злокачественная опухоль", score: 2 },
        { label: "Боль в одной ноге", score: 3 },
        { label: "Кровохарканье", score: 2 },
        { label: "ЧСС 75–94 в минуту", score: 3 },
        { label: "ЧСС ≥ 95 в минуту", score: 5 },
        { label: "Боль при пальпации или отёк одной из нижних конечностей", score: 4 }
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала Wells (ТЭЛА)'; // Текст кнопки в меню
        
        btn.addEventListener('click', () => {
            
            // HTML-каркас с компактными стилями
            const contentHtml = `
                <style>
                    .wells-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .wells-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .wells-list {
                        display: flex;
                        flex-direction: column;
                        gap: 6px !important;
                    }
                    .wells-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 6px 10px !important;
                        gap: 10px !important;
                    }
                    .wells-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .wells-select-wrap {
                        width: 90px !important;
                        flex-shrink: 0;
                    }
                    .wells-select {
                        width: 100% !important;
                        padding: 4px 20px 4px 6px !important;
                        font-size: 13px !important;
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
                    .wells-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .wells-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                    .wells-result {
                        padding: 12px !important;
                        font-size: 15px !important;
                        margin-top: 4px !important;
                        text-align: center;
                        font-weight: bold;
                        border-radius: 6px;
                        border: 1px solid var(--panel-border);
                        background: var(--panel-sub-bg);
                        color: var(--text-color);
                    }
                </style>

                <div class="wells-container">
                    <div class="wells-title">Шкала Wells (ТЭЛА)</div>
                    
                    <div class="wells-list" id="wells-rows-container"></div>
                    
                    <div class="calc-total-box wells-total">
                        Сумма баллов: <span id="wells-total-val">0</span>
                    </div>
                    
                    <div class="wells-result" id="wells-result-box" style="display: none;">
                        <!-- Результат -->
                    </div>
                </div>
            `;

            // Логика инициализации
            const initCalculator = () => {
                const container = document.getElementById('wells-rows-container');
                const totalEl = document.getElementById('wells-total-val');
                const resultBox = document.getElementById('wells-result-box');
                
                container.innerHTML = '';

                wellsData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'wells-row';

                    const label = document.createElement('span');
                    label.className = 'wells-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'wells-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'wells-select';
                    select.id = `wells-select-${index}`;
                    
                    // Добавляем "Нет" по умолчанию и "Да"
                    select.innerHTML = `
                        <option value="0">Нет</option>
                        <option value="${item.score}">Да</option>
                    `;

                    const score = document.createElement('span');
                    score.className = 'wells-score';
                    score.id = `wells-score-${index}`;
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
                        wellsData.forEach((_, i) => {
                            const s = document.getElementById(`wells-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;

                        // Интерпретация
                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";
                        
                        if (total <= 3) { 
                            info = "Низкая вероятность ТЭЛА"; 
                            color = "#4CAF50"; 
                        } else if (total <= 10) { 
                            info = "Средняя вероятность ТЭЛА"; 
                            color = "#FF9800"; 
                        } else { 
                            info = "Высокая вероятность ТЭЛА"; 
                            color = "#F44336"; 
                        }
                        
                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    });
                });
            };

            // Открываем страницу калькулятора. В шапке будет "Шкала Wells"
            window.openCalculatorPage('Шкала Wells', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
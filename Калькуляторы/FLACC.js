document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные шкалы боли FLACC (дети с 2 месяцев до 3 лет)
    const flaccData = [
        {label: "Лицо", options: [{ text: "Неопределенное выражение или улыбка", score: 0 }, { text: "Редко — гримаса или сдвинутые брови. Замкнутость. Не проявляет интереса", score: 1 }, { text: "Частое или постоянное дрожание подбородка. Сжимание челюстей", score: 2 }]},
        {label: "Ноги", options: [{ text: "Нормальное положение, расслабленность", score: 0 }, { text: "Не может найти нормального положения, постоянно двигает ногами. Ноги напряжены", score: 1 }, { text: "Брыкание и поднимание ног", score: 2 }]},
        {label: "Движения", options: [{ text: "Лежит спокойно, положение нормальное, легко двигается", score: 0 }, { text: "Корчится, сдвигается вперед и назад, напряжен", score: 1 }, { text: "Выгибается дугой, ригидность, подергивания", score: 2 }]},
        {label: "Плач", options: [{ text: "Нет плача (в состоянии бодрствования и во сне)", score: 0 }, { text: "Стонет или хнычет, время от времени жалуется", score: 1 }, { text: "Долго плачет, кричит или всхлипывает, часто жалуется", score: 2 }]},
        {label: "Насколько поддается успокоению", options: [{ text: "Доволен, спокоен", score: 0 }, { text: "Успокаивается от прикосновений, объятий, разговоров. Можно отвлечь", score: 1 }, { text: "Трудно успокоить", score: 2 }]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала боли FLACC';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .flacc-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .flacc-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .flacc-subtitle {
                        font-size: 13px !important;
                        text-align: center;
                        color: var(--text-color);
                        opacity: 0.75;
                        margin: -2px 0 2px 0;
                        line-height: 1.3;
                    }
                    .flacc-list {
                        display: flex;
                        flex-direction: column;
                        gap: 8px !important;
                    }
                    .flacc-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 8px 10px !important;
                        gap: 10px !important;
                    }
                    .flacc-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .flacc-select-wrap {
                        width: 160px !important;
                        flex-shrink: 0;
                    }
                    .flacc-select {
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
                    .flacc-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .flacc-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                    .flacc-result {
                        padding: 12px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                        text-align: center;
                        font-weight: bold;
                        border-radius: 6px;
                        border: 1px solid var(--panel-border);
                        background: var(--panel-sub-bg);
                        color: var(--text-color);
                    }
                </style>

                <div class="flacc-container">
                    <div class="flacc-title">Шкала боли FLACC</div>
                    <div class="flacc-subtitle">Для оценки боли у детей с 2 месяцев до 3 лет</div>

                    <div class="flacc-list" id="flacc-rows-container"></div>

                    <div class="calc-total-box flacc-total">
                        Сумма баллов: <span id="flacc-total-val">0</span>
                    </div>

                    <div class="flacc-result" id="flacc-result-box" style="display: none;">
                        <!-- Результат -->
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const container = document.getElementById('flacc-rows-container');
                const totalEl = document.getElementById('flacc-total-val');
                const resultBox = document.getElementById('flacc-result-box');

                function updateTotal() {
                    let total = 0;
                    let allSelected = true;

                    flaccData.forEach((_, i) => {
                        const s = document.getElementById(`flacc-select-${i}`);
                        const v = parseInt(s.value);
                        total += isNaN(v) ? 0 : v;
                        if (isNaN(v)) allSelected = false;
                    });

                    totalEl.textContent = total;

                    if (allSelected) {
                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";

                        if (total === 0) { info = "Спокоен"; color = "#4CAF50"; }
                        else if (total <= 3) { info = "Небольшой дискомфорт"; color = "#8BC34A"; }
                        else if (total <= 6) { info = "Небольшая боль"; color = "#FF9800"; }
                        else { info = "Сильная боль"; color = "#F44336"; }

                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    } else {
                        resultBox.style.display = 'none';
                        resultBox.textContent = '';
                    }
                }

                container.innerHTML = '';

                flaccData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'flacc-row';

                    const label = document.createElement('span');
                    label.className = 'flacc-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'flacc-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'flacc-select';
                    select.id = `flacc-select-${index}`;

                    select.innerHTML = `<option value="">—</option>` +
                        item.options.map(o => `<option value="${o.score}">${o.text} (${o.score})</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'flacc-score';
                    score.id = `flacc-score-${index}`;
                    score.textContent = "—";

                    selectWrap.appendChild(select);
                    row.appendChild(label);
                    row.appendChild(selectWrap);
                    row.appendChild(score);
                    container.appendChild(row);

                    select.addEventListener('change', () => {
                        if (select.value === "") {
                            score.textContent = "—";
                        } else {
                            score.textContent = select.value;
                        }
                        updateTotal();
                    });
                });
            };

            window.openCalculatorPage('FLACC', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные шкалы CIWA-Ar (оценка состояния отмены алкоголя)
    const ciwaData = [
        {label: "Тошнота и рвота", hint: "«Не испытываете ли Вы тошноты? Не было ли у Вас рвоты?» Наблюдение.",
         options: [{ text: "Нет ни тошноты ни рвоты", score: 0 }, { text: "Легкая тошнота без рвоты", score: 1 }, { text: "Подкатывающая тошнота с позывами на рвоту", score: 4 }, { text: "Постоянная тошнота, частые позывы на рвоту и рвота", score: 7 }]},
        {label: "Тремор (пальцев рук и предплечья)", hint: "«Вытяните руки и разведите пальцы». Наблюдение.",
         options: [{ text: "Отсутствует", score: 0 }, { text: "Не видно, но его можно почувствовать пальцами", score: 1 }, { text: "Умеренный, в т. ч. с распространением на предплечье", score: 4 }, { text: "Тяжелый, даже без распространения на предплечье", score: 7 }]},
        {label: "Пароксизмальная потливость", hint: "Наблюдение.",
         options: [{ text: "Признаки потливости отсутствуют", score: 0 }, { text: "Влажные ладони", score: 1 }, { text: "Капли пота на лбу", score: 4 }, { text: "Тотальный гипергидроз", score: 7 }]},
        {label: "Тревога", hint: "«Вам тревожно? Вы испытываете беспокойство?» Наблюдение.",
         options: [{ text: "Нет тревоги, спокоен/спокойна", score: 0 }, { text: "Слегка тревожен/тревожна", score: 1 }, { text: "Умеренно тревожен(на), или старается контролировать себя так, что тревогу можно заподозрить", score: 4 }, { text: "Эквивалентна острым паническим состояниям, которые можно видеть в состоянии делирия или при острых шизофренических реакциях", score: 7 }]},
        {label: "Возбуждение (ажитация)", hint: "Наблюдение.",
         options: [{ text: "Нормальная активность", score: 0 }, { text: "Несколько повышенная активность", score: 1 }, { text: "Умеренно выраженная нетерпеливость и беспокойство", score: 4 }, { text: "Хождение туда-сюда во время обследования/разговора или постоянное метание", score: 7 }]},
        {label: "Головная боль, тяжесть в голове", hint: "«Вы не испытываете каких-либо необычных ощущений в голове? Нет ощущения, что голова как будто стянута обручем?» При оценке не учитывать головокружение.",
         options: [{ text: "Отсутствует", score: 0 }, { text: "Очень легкая", score: 1 }, { text: "Легкая", score: 2 }, { text: "Умеренная", score: 3 }, { text: "Умеренно выраженная", score: 4 }, { text: "Выраженная", score: 5 }, { text: "Очень выраженная", score: 6 }, { text: "Исключительно выраженная", score: 7 }]},
        {label: "Тактильные расстройства", hint: "«Чувствуете ли Вы зуд, покалывание, ощущение ожога либо онемения, ощущение ползания насекомых по коже?» Наблюдение.",
         options: [{ text: "Нет", score: 0 }, { text: "Очень слабые", score: 1 }, { text: "Легкие", score: 2 }, { text: "Средней тяжести", score: 3 }, { text: "Галлюцинации от средней тяжести до тяжелых", score: 4 }, { text: "Тяжелые галлюцинации", score: 5 }, { text: "Крайне тяжелые галлюцинации", score: 6 }, { text: "Непрекращающиеся галлюцинации", score: 7 }]},
        {label: "Слуховые нарушения", hint: "«Не беспокоят ли Вас звуки вокруг? Не кажутся ли они очень резкими? Не пугают ли они Вас? Вы что-нибудь слышите, что Вас беспокоит? Слышите ли Вы что-нибудь такое, чего на самом деле нет?» Наблюдение.",
         options: [{ text: "Отсутствуют", score: 0 }, { text: "В очень легкой степени резкость звуков или пугающий характер звуков", score: 1 }, { text: "В легкой степени резкость звуков или пугающий характер звуков", score: 2 }, { text: "В умеренной степени резкость звуков или пугающий характер звуков", score: 3 }, { text: "Умеренно выраженные галлюцинации", score: 4 }, { text: "Выраженные галлюцинации", score: 5 }, { text: "Исключительно выраженные галлюцинации", score: 6 }, { text: "Непрекращающиеся галлюцинации", score: 7 }]},
        {label: "Визуальные нарушения", hint: "«Не кажется ли Вам свет очень ярким? Не кажутся ли измененными цвета? Не режет ли свет глаза? Вы что-нибудь видите, что Вас беспокоит? Видите ли Вы что-нибудь такое, чего на самом деле нет?» Наблюдение.",
         options: [{ text: "Отсутствуют", score: 0 }, { text: "В очень легкой степени резкость звуков или пугающий характер звуков", score: 1 }, { text: "В легкой степени резкость звуков или пугающий характер звуков", score: 2 }, { text: "В умеренной степени резкость звуков или пугающий характер звуков", score: 3 }, { text: "Умеренно выраженные галлюцинации", score: 4 }, { text: "Выраженные галлюцинации", score: 5 }, { text: "Исключительно выраженные галлюцинации", score: 6 }, { text: "Непрекращающиеся галлюцинации", score: 7 }]},
        {label: "Ориентировка и нарушение ясности сознания", hint: "«Какое сегодня число? Где Вы? Кто я?»",
         options: [{ text: "Ориентирован и может производить порядковые сложения чисел", score: 0 }, { text: "Не может производить порядковые сложения чисел и не уверен в дате", score: 1 }, { text: "Дезориентирован в дате не более чем на 2 календарных дня", score: 2 }, { text: "Дезориентирован в дате более чем на 2 календарных дня", score: 3 }, { text: "Дезориентирован в месте и/или в личности", score: 4 }]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Оценка состояния отмены алкоголя';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .ciwa-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .ciwa-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .ciwa-list {
                        display: flex;
                        flex-direction: column;
                        gap: 8px !important;
                    }
                    .ciwa-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 8px 10px !important;
                        gap: 10px !important;
                    }
                    .ciwa-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .ciwa-hint {
                        display: block;
                        font-size: 11px !important;
                        font-weight: 400 !important;
                        opacity: 0.7;
                        margin-top: 2px;
                        line-height: 1.25 !important;
                    }
                    .ciwa-select-wrap {
                        width: 160px !important;
                        flex-shrink: 0;
                    }
                    .ciwa-select {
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
                    .ciwa-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .ciwa-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                    .ciwa-result {
                        padding: 12px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                        text-align: center;
                        font-weight: bold;
                        border-radius: 6px;
                        border: 1px solid var(--panel-border);
                        background: var(--panel-sub-bg);
                        color: var(--text-color);
                        line-height: 1.3;
                    }
                </style>

                <div class="ciwa-container">
                    <div class="ciwa-title">Оценка состояния отмены алкоголя (CIWA-Ar)</div>

                    <div class="ciwa-list" id="ciwa-rows-container"></div>

                    <div class="calc-total-box ciwa-total">
                        Сумма баллов: <span id="ciwa-total-val">0</span>
                    </div>

                    <div class="ciwa-result" id="ciwa-result-box" style="display: none;">
                        <!-- Результат -->
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const container = document.getElementById('ciwa-rows-container');
                const totalEl = document.getElementById('ciwa-total-val');
                const resultBox = document.getElementById('ciwa-result-box');

                container.innerHTML = '';

                function updateTotal() {
                    let total = 0;
                    let allSelected = true;

                    ciwaData.forEach((_, i) => {
                        const s = document.getElementById(`ciwa-select-${i}`);
                        const v = s.value === "" ? NaN : parseInt(s.value);
                        total += isNaN(v) ? 0 : v;
                        if (isNaN(v)) allSelected = false;
                    });

                    totalEl.textContent = total;

                    if (allSelected) {
                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";

                        if (total <= 9) { info = "Отсутствие или легкая степень алкогольной абстиненции"; color = "#4CAF50"; }
                        else if (total <= 19) { info = "Абстиненция средней тяжести"; color = "#FF9800"; }
                        else { info = "Тяжелая абстиненция с высоким риском алкогольного делирия"; color = "#F44336"; }

                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    } else {
                        resultBox.style.display = 'none';
                        resultBox.textContent = '';
                    }
                }

                ciwaData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'ciwa-row';

                    const label = document.createElement('span');
                    label.className = 'ciwa-label';
                    label.innerHTML = item.label + '<span class="ciwa-hint">' + item.hint + '</span>';

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'ciwa-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'ciwa-select';
                    select.id = `ciwa-select-${index}`;

                    select.innerHTML = `<option value="">—</option>` +
                        item.options.map(o => `<option value="${o.score}">${o.text} (${o.score})</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'ciwa-score';
                    score.id = `ciwa-score-${index}`;
                    score.textContent = "—";

                    selectWrap.appendChild(select);
                    row.appendChild(label);
                    row.appendChild(selectWrap);
                    row.appendChild(score);
                    container.appendChild(row);

                    select.addEventListener('change', () => {
                        score.textContent = select.value === "" ? "—" : select.value;
                        updateTotal();
                    });
                });
            };

            window.openCalculatorPage('CIWA-Ar', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные дегидратации (эксикоза) по В.И. Покровскому
    const exData = {
        "adult": {
            label: "Взрослые",
            degrees: {
                "deg1": {
                    label: "I степень",
                    values: {
                        "Рвота": "1–3 раза",
                        "Стул": "3–5 раз в сутки, необильный",
                        "Жажда": "Умеренная",
                        "Изменение голоса": "Нет",
                        "Эластичность и тургор кожи": "Норма",
                        "Судороги": "Нет",
                        "Дыхание": "Норма",
                        "Снижение АД": "До 100/60 мм рт. ст.",
                        "Пульс": "До 100 в минуту",
                        "Кожа": "Розовая, теплая",
                        "Живот": "—",
                        "Диурез": "Не изменен",
                        "Тоны сердца": "Звучные, ясные",
                        "Температура": "Нормальная или повышенная",
                        "Сухость слизистой рта": "+",
                        "Цианоз": "Нет",
                        "Сознание": "Ясное"
                    }
                },
                "deg2": {
                    label: "II степень",
                    values: {
                        "Рвота": "5–7 раз",
                        "Стул": "10–15 раз в сутки, жидкий, обильный, без примесей",
                        "Жажда": "Резко выражена",
                        "Изменение голоса": "Снижение тембра, голос тихий",
                        "Эластичность и тургор кожи": "Снижен умеренно",
                        "Судороги": "Редкие судороги икроножных мышц",
                        "Дыхание": "До 25 в минуту",
                        "Снижение АД": "До 90/50 мм рт. ст.",
                        "Пульс": "От 100 до 115 в минуту",
                        "Кожа": "Сухая",
                        "Живот": "—",
                        "Диурез": "Олигоурия, снижение до 400 мл в сутки",
                        "Тоны сердца": "Умеренно приглушены",
                        "Температура": "Нормальная",
                        "Сухость слизистой рта": "++",
                        "Цианоз": "Бледность кожи, цианоз носогубного треугольника",
                        "Сознание": "Сохранено"
                    }
                },
                "deg3": {
                    label: "III степень",
                    values: {
                        "Рвота": "10 раз обильная, без предшествующей тошноты",
                        "Стул": "Обильный, до 20 и более раз в сутки, белесоватого цвета",
                        "Жажда": "Неутолимая",
                        "Изменение голоса": "Осиплость до хрипоты",
                        "Эластичность и тургор кожи": "Снижен значительно, складки",
                        "Судороги": "Частые судороги в мышцах верхних и нижних конечностей",
                        "Дыхание": "Поверхностное до 30 в минуту",
                        "Снижение АД": "До 60/30 мм рт. ст.",
                        "Пульс": "От 120 до 130 в минуту слабого наполнения",
                        "Кожа": "Липкая, холодная, морщинистая",
                        "Живот": "Запавший, «шум плеска»",
                        "Диурез": "Олигоурия до 200 мл в сутки",
                        "Тоны сердца": "Глухие, систолический шум на верхушке",
                        "Температура": "Субнормальная",
                        "Сухость слизистой рта": "+++",
                        "Цианоз": "Акроцианоз",
                        "Сознание": "Спутанное"
                    }
                },
                "deg4": {
                    label: "IV степень",
                    values: {
                        "Рвота": "Прекращается или без счета",
                        "Стул": "Без счета, императивный, может прекратиться, парез сфинктера прямой кишки",
                        "Жажда": "Неутолимая",
                        "Изменение голоса": "Афония",
                        "Эластичность и тургор кожи": "Нерасправляющаяся складка, «рука прачки», «лицо Гиппократа»",
                        "Судороги": "Генерализованные судороги верхних и нижних конечностей, мышц туловища",
                        "Дыхание": "Поверхностное 40 и более в минуту, возможно Чейн-Стокса",
                        "Снижение АД": "Не определяется",
                        "Пульс": "Нитевидный, больше 140 в минуту, не определяется",
                        "Кожа": "Бледная, холодная, глазные яблоки запавшие, цианотичность вокруг глаз",
                        "Живот": "Втянут",
                        "Диурез": "Анурия",
                        "Тоны сердца": "Глухие, едва уловимые, выслушивается систолический шум",
                        "Температура": "Гипотермия",
                        "Сухость слизистой рта": "++++",
                        "Цианоз": "Диффузный цианоз",
                        "Сознание": "Спутанное"
                    }
                }
            }
        },
        "child": {
            label: "Дети",
            degrees: {
                "deg1": {
                    label: "I степень",
                    values: {
                        "Оценка состояния": "Средней тяжести",
                        "Сознание, реакция на окружающее": "Норма",
                        "Жажда": "Умеренная",
                        "Голос": "Норма",
                        "Рвота": "До 5 раз",
                        "Стул": "До 5 раз",
                        "Температура тела": "Норма",
                        "Цианоз": "Нет",
                        "Видимые слизистые оболочки": "Влажные",
                        "Кожная складка, тургор кожи": "Расправляется быстро, тургор умеренно снижен",
                        "Большой родничок": "Норма",
                        "Глазные яблоки": "Эластичные",
                        "Артериальное давление": "Норма или слегка повышено",
                        "Тоны сердца": "Громкие",
                        "Тахикардия": "Нет",
                        "Дыхание": "Норма",
                        "Диурез": "Сохранен",
                        "Реакция на боль": "Выражена"
                    }
                },
                "deg2": {
                    label: "II степень",
                    values: {
                        "Оценка состояния": "От средней тяжести до тяжелого",
                        "Сознание, реакция на окружающее": "Возбуждение или сонливость, вялость",
                        "Жажда": "Резко выражена",
                        "Голос": "Ослаблен",
                        "Рвота": "До 10 раз",
                        "Стул": "До 10 раз в сутки, энтеритный",
                        "Температура тела": "Часто повышена",
                        "Цианоз": "Умеренный",
                        "Видимые слизистые оболочки": "Суховаты, слегка гиперемированы",
                        "Кожная складка, тургор кожи": "Расправляется менее чем за 2 секунды",
                        "Большой родничок": "Слегка запавший",
                        "Глазные яблоки": "Мягкие",
                        "Артериальное давление": "Систолическое — норма, диастолическое — повышено",
                        "Тоны сердца": "Слегка приглушены",
                        "Тахикардия": "Умеренная",
                        "Дыхание": "Тахипноэ",
                        "Диурез": "Снижен",
                        "Реакция на боль": "Ослаблена"
                    }
                },
                "deg34": {
                    label: "III–IV степень",
                    values: {
                        "Оценка состояния": "Очень тяжелое",
                        "Сознание, реакция на окружающее": "Нарушено",
                        "Жажда": "Отсутствует",
                        "Голос": "Часто афония",
                        "Рвота": "Более 10 раз",
                        "Стул": "Более 10 раз, водянистый",
                        "Температура тела": "Часто ниже нормы",
                        "Цианоз": "Резко выражен",
                        "Видимые слизистые оболочки": "Сухие, ярко гиперемированы",
                        "Кожная складка, тургор кожи": "Сохраняется более 2 секунд, тургор резко снижен",
                        "Большой родничок": "Втянут",
                        "Глазные яблоки": "Западают",
                        "Артериальное давление": "Снижено",
                        "Тоны сердца": "Глухие",
                        "Тахикардия": "Выраженная, быстрый пульс слабого наполнения",
                        "Дыхание": "Глубокое, аритмичное, одышка",
                        "Диурез": "Олигоанурия",
                        "Реакция на боль": "Отсутствует"
                    }
                }
            }
        }
    };

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Дегидратация (Эксикоз)';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .ex-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .ex-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 2px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .ex-subtitle {
                        font-size: 13px !important;
                        text-align: center;
                        color: var(--text-color);
                        opacity: 0.75;
                        margin: -2px 0 2px 0;
                        line-height: 1.3;
                    }
                    .ex-select {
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
                    .ex-results {
                        display: none;
                        flex-direction: column;
                        gap: 8px;
                        margin-top: 6px;
                        padding: 15px;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 8px;
                    }
                    .ex-res-item {
                        font-size: 16px;
                        line-height: 1.4;
                        color: var(--text-color);
                        border-bottom: 1px dashed var(--panel-border);
                        padding-bottom: 8px;
                    }
                    .ex-res-item:last-child {
                        border-bottom: none;
                        padding-bottom: 0;
                    }
                    .ex-res-param {
                        font-weight: bold;
                        display: block;
                        margin-bottom: 2px;
                    }
                    .ex-res-value {
                        display: block;
                    }
                </style>

                <div class="ex-container">
                    <div class="ex-title">Дегидратация (эксикоз)</div>
                    <div class="ex-subtitle">По В.И. Покровскому</div>

                    <select class="ex-select" id="ex-group-select">
                        <option value="" disabled selected>Выберите категорию</option>
                        <option value="adult">Взрослые</option>
                        <option value="child">Дети</option>
                    </select>

                    <select class="ex-select" id="ex-degree-select" style="display: none;" disabled>
                        <option value="" disabled selected>Выберите степень</option>
                    </select>

                    <div class="ex-results" id="ex-results-box">
                        <!-- Сюда подставляются показатели -->
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const groupSelect = document.getElementById('ex-group-select');
                const degreeSelect = document.getElementById('ex-degree-select');
                const resBox = document.getElementById('ex-results-box');

                // При выборе категории — заполняем селект степеней
                groupSelect.addEventListener('change', () => {
                    const group = exData[groupSelect.value];

                    resBox.style.display = 'none';
                    resBox.innerHTML = '';

                    degreeSelect.innerHTML = '<option value="" disabled selected>Выберите степень</option>';

                    if (group) {
                        Object.entries(group.degrees).forEach(([key, deg]) => {
                            const opt = document.createElement('option');
                            opt.value = key;
                            opt.textContent = deg.label;
                            degreeSelect.appendChild(opt);
                        });
                        degreeSelect.style.display = 'block';
                        degreeSelect.disabled = false;
                    } else {
                        degreeSelect.style.display = 'none';
                        degreeSelect.disabled = true;
                    }
                });

                // При выборе степени — выводим показатели
                degreeSelect.addEventListener('change', () => {
                    const group = exData[groupSelect.value];
                    const degree = group ? group.degrees[degreeSelect.value] : null;

                    if (!degree) {
                        resBox.style.display = 'none';
                        resBox.innerHTML = '';
                        return;
                    }

                    resBox.innerHTML = Object.entries(degree.values).map(([param, value]) =>
                        '<div class="ex-res-item">' +
                            '<span class="ex-res-param">' + param + ':</span>' +
                            '<span class="ex-res-value">' + value + '</span>' +
                        '</div>'
                    ).join('');

                    resBox.style.display = 'flex';
                });
            };

            window.openCalculatorPage('Дегидратация (Эксикоз)', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

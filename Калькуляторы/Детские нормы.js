// ==========================================
// ДАННЫЕ: НОРМЫ ДЕТЕЙ
// ==========================================
const norms = {
    "Новорождённые": {girl:{h:49.5,w:3.3}, boy:{h:50.4,w:3.5}, chss:"130-140 в минуту", chdd:"40-60 в минуту", ad:"70/40 мм. рт. ст."},
    "1 месяц": {girl:{h:53.5,w:4.1}, boy:{h:54.5,w:4.3}, chss:"130-140 в минуту", chdd:"40-60 в минуту", ad:"70/40 мм. рт. ст."},
    "2 месяца": {girl:{h:56.9,w:5}, boy:{h:57.7,w:5.3}, chss:"130-140 в минуту", chdd:"40-60 в минуту", ad:"70/40 мм. рт. ст."},
    "3 месяца": {girl:{h:60.2,w:5.9}, boy:{h:61.3,w:6.2}, chss:"120-130 в минуту", chdd:"35-40 в минуту", ad:"85/40 мм. рт. ст."},
    "4 месяца": {girl:{h:62.1,w:6.5}, boy:{h:63.8,w:6.9}, chss:"120-130 в минуту", chdd:"35-40 в минуту", ad:"85/40 мм. рт. ст."},
    "5 месяцев": {girl:{h:63.9,w:7.2}, boy:{h:66.9,w:7.8}, chss:"120-130 в минуту", chdd:"35-40 в минуту", ad:"85/40 мм. рт. ст."},
    "6 месяцев": {girl:{h:66.6,w:7.9}, boy:{h:67.9,w:8.7}, chss:"120-125 в минуту", chdd:"33-35 в минуту", ad:"90/55 мм. рт. ст."},
    "7 месяцев": {girl:{h:67.4,w:8.1}, boy:{h:69.6,w:8.9}, chss:"120-125 в минуту", chdd:"33-35 в минуту", ad:"90/55 мм. рт. ст."},
    "8 месяцев": {girl:{h:69.8,w:8.3}, boy:{h:71.2,w:9.3}, chss:"120-125 в минуту", chdd:"33-35 в минуту", ad:"90/55 мм. рт. ст."},
    "9 месяцев": {girl:{h:70.6,w:9}, boy:{h:72.8,w:9.8}, chss:"120-125 в минуту", chdd:"33-35 в минуту", ad:"90/55 мм. рт. ст."},
    "10 месяцев": {girl:{h:72.1,w:9.5}, boy:{h:73.9,w:10.3}, chss:"120-125 в минуту", chdd:"30-32 в минуту", ad:"90/55 мм. рт. ст."},
    "11 месяцев": {girl:{h:73.6,w:9.8}, boy:{h:74.9,w:10.4}, chss:"120-125 в минуту", chdd:"33-35 в минуту", ad:"90/55 мм. рт. ст."},
    "1 год": {girl:{h:74.8,w:10.1}, boy:{h:75.7,w:10.8}, chss:"120 в минуту", chdd:"30-32 в минуту", ad:"92/56 мм. рт. ст."},
    "2 года": {girl:{h:86.1,w:12.6}, boy:{h:88.2,w:13}, chss:"110-115 в минуту", chdd:"26-30 в минуту", ad:"94/56 мм. рт. ст."},
    "3 года": {girl:{h:97.3,w:14.8}, boy:{h:95.7,w:14.9}, chss:"110-115 в минуту", chdd:"26-30 в минуту", ad:"94/56 мм. рт. ст."},
    "4 года": {girl:{h:100.6,w:16}, boy:{h:102.4,w:17.1}, chss:"100-105 в минуту", chdd:"24-26 в минуту", ad:"98/56 мм. рт. ст."},
    "5 лет": {girl:{h:109,w:18.3}, boy:{h:110.4,w:19.7}, chss:"100 в минуту", chdd:"24-26 в минуту", ad:"100/60 мм. рт. ст."},
    "6 лет": {girl:{h:115.7,w:21.3}, boy:{h:115.9,w:21.9}, chss:"90-95 в минуту", chdd:"24-26 в минуту", ad:"100/60 мм. рт. ст."},
    "7 лет": {girl:{h:123.6,w:24.5}, boy:{h:123.9,w:24.9}, chss:"85-92 в минуту", chdd:"21-23 в минуту", ad:"100/60 мм. рт. ст."},
    "8 лет": {girl:{h:129,w:27.4}, boy:{h:129.7,w:27.8}, chss:"80-85 в минуту", chdd:"21-23 в минуту", ad:"100/60 мм. рт. ст."},
    "9 лет": {girl:{h:136.9,w:31}, boy:{h:134.6,w:30.6}, chss:"80-85 в минуту", chdd:"21-23 в минуту", ad:"100/60 мм. рт. ст."},
    "10 лет": {girl:{h:140.3,w:34.3}, boy:{h:140.3,w:33.7}, chss:"78-84 в минуту", chdd:"18-21 в минуту", ad:"105/70 мм. рт. ст."},
    "11 лет": {girl:{h:144.5,w:37.4}, boy:{h:143.4,w:35.4}, chss:"78-84 в минуту", chdd:"18-21 в минуту", ad:"105/70 мм. рт. ст."},
    "12 лет": {girl:{h:152.8,w:44}, boy:{h:150,w:41.2}, chss:"75-82 в минуту", chdd:"18-21 в минуту", ad:"110/70 мм. рт. ст."},
    "13 лет": {girl:{h:156.8,w:48.5}, boy:{h:156.6,w:45.8}, chss:"75-82 в минуту", chdd:"18-21 в минуту", ad:"110/70 мм. рт. ст."},
    "14 лет": {girl:{h:160.8,w:51.3}, boy:{h:162.6,w:51.2}, chss:"72-78 в минуту", chdd:"16-18 в минуту", ad:"120/70 мм. рт. ст."},
    "15 лет": {girl:{h:161.9,w:54.8}, boy:{h:170.1,w:56.3}, chss:"70-72 в минуту", chdd:"16-18 в минуту", ad:"120/70 мм. рт. ст."},
    "16 лет": {girl:{h:162.6,w:55.6}, boy:{h:173.6,w:62}, chss:"70-72 в минуту", chdd:"16-18 в минуту", ad:"120/80 мм. рт. ст."},
    "17 лет": {girl:{h:162.9,w:56.4}, boy:{h:175.3,w:66.8}, chss:"70-72 в минуту", chdd:"16-18 в минуту", ad:"120/80 мм. рт. ст."}
};

// ==========================================
// HTML-ШАБЛОН КАЛЬКУЛЯТОРА
// ==========================================
const childNormsHtml = `
    <div class="calc-container">
        <h2 class="calc-title">Расчёт примерных возрастных норм</h2>
        
        <div class="calc-rows-wrapper">
            <!-- Карточка выбора возраста -->
            <div class="calc-row-item" style="flex-wrap: nowrap; padding: 12px 15px;">
                <div class="calc-label" style="font-size: 16px; font-weight: 600;">Возраст ребёнка</div>
                <div class="calc-select-wrapper" style="width: 130px;">
                    <select id="child-age-select" class="calc-select" style="font-size: 16px; padding: 8px 10px;">
                        <option value="">Выберите</option>
                    </select>
                </div>
                <div class="calc-score"></div>
            </div>

            <!-- Блок выбора пола -->
            <div class="calc-row-item" style="display: flex; flex-direction: column; align-items: stretch; gap: 15px; padding: 15px;">
                <div class="calc-label" style="font-size: 16px; font-weight: 600; text-align: center; width: 100%; margin: 0;">Пол ребёнка</div>
                <div class="gender-buttons">
                    <button type="button" id="btn-boy" class="gender-btn btn-boy">Мальчик</button>
                    <button type="button" id="btn-girl" class="gender-btn btn-girl">Девочка</button>
                </div>
            </div>
        </div>

        <!-- Блок с результатами -->
        <div id="child-norm-result" class="calc-result-box" style="display: none;">
            <!-- Сюда JS будет вставлять результат -->
        </div>
    </div>
`;

// ==========================================
// ЛОГИКА ИНИЦИАЛИЗАЦИИ
// ==========================================
function initChildNormsCalc() {
    const ageSelect = document.getElementById("child-age-select");
    const btnBoy = document.getElementById("btn-boy");
    const btnGirl = document.getElementById("btn-girl");
    const resultBox = document.getElementById("child-norm-result");

    if (!ageSelect || !btnBoy || !btnGirl || !resultBox) return;

    let currentGender = null;

    // Заполняем список возрастов
    ageSelect.innerHTML = '<option value="">Выберите</option>';
    Object.keys(norms).forEach(age => {
        const opt = document.createElement("option");
        opt.value = age;
        opt.textContent = age;
        ageSelect.appendChild(opt);
    });

    function calculate() {
        const age = ageSelect.value;

        if (!age || !currentGender) {
            resultBox.style.display = "none";
            return;
        }

        const d = norms[age];
        const g = d[currentGender];

        // Формируем красивый результат
        resultBox.innerHTML = `
            <div class="result-row"><span>Рост:</span> <b>${g.h} см</b></div>
            <div class="result-row"><span>Вес:</span> <b>${g.w} кг</b></div>
            <div class="result-row"><span>ЧСС:</span> <b>${d.chss}</b></div>
            <div class="result-row"><span>ЧДД:</span> <b>${d.chdd}</b></div>
            <div class="result-row"><span>АД:</span> <b>${d.ad}</b></div>
        `;
        resultBox.style.display = "block";
    }

    // Обработчик кнопки "Мальчик"
    btnBoy.addEventListener("click", () => {
        currentGender = "boy";
        btnBoy.classList.add("active");
        btnGirl.classList.remove("active");
        calculate();
    });

    // Обработчик кнопки "Девочка"
    btnGirl.addEventListener("click", () => {
        currentGender = "girl";
        btnGirl.classList.add("active");
        btnBoy.classList.remove("active");
        calculate();
    });

    ageSelect.addEventListener("change", calculate);
}

// ==========================================
// СОЗДАНИЕ КНОПКИ В СЕТКЕ
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const btnContainer = document.getElementById("calculators-list");
    if (!btnContainer) return;

    const btn = document.createElement("button");
    btn.className = "calculator-btn";
    btn.textContent = "Детские нормы";

    btn.onclick = () => {
        window.openCalculatorPage("Детские нормы", childNormsHtml, initChildNormsCalc);
    };

    btnContainer.appendChild(btn);
});
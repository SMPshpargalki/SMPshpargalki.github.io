document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Таблица ВДМ
    const vdmTable = [
        { min: 8,  max: 9,  vdm: "8–9 см" },
        { min: 10, max: 11, vdm: "10–11 см" },
        { min: 12, max: 13, vdm: "10–11 см" },
        { min: 14, max: 15, vdm: "12–13 см" },
        { min: 16, max: 17, vdm: "14–19 см" },
        { min: 18, max: 19, vdm: "16–21 см" },
        { min: 20, max: 21, vdm: "18–24 см" },
        { min: 22, max: 23, vdm: "21–25 см" },
        { min: 24, max: 25, vdm: "23–27 см" },
        { min: 26, max: 27, vdm: "25–28 см" },
        { min: 28, max: 29, vdm: "26–31 см" },
        { min: 30, max: 31, vdm: "29–32 см" },
        { min: 32, max: 33, vdm: "31–33 см" },
        { min: 34, max: 35, vdm: "32–33 см" },
        { min: 36, max: 37, vdm: "32–37 см" },
        { min: 38, max: 39, vdm: "35–38 см" },
        { min: 40, max: 41, vdm: "34–35 см" }
    ];

    function getVDM(weeks) {
        const row = vdmTable.find(item => weeks >= item.min && weeks <= item.max);
        return row ? row.vdm : "нет данных";
    }

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Срок беременности, ВДМ и ПДР';

        btn.addEventListener('click', () => {

            const contentHtml = `
                <style>
                    .preg-container {
                        display: flex;
                        flex-direction: column;
                        gap: 15px !important;
                        padding-top: 10px;
                    }
                    .preg-title {
                        font-size: 18px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .preg-input-group {
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                    }
                    .preg-label {
                        font-size: 18px !important;
                        font-weight: 500;
                        color: var(--text-color);
                    }
                    .preg-date-input {
                        width: 100%;
                        padding: 12px;
                        border-radius: 8px;
                        border: 1px solid var(--panel-border);
                        background-color: var(--panel-bg);
                        color: var(--text-color);
                        font-size: 18px;
                        outline: none;
                    }
                    .preg-results {
                        display: none;
                        flex-direction: column;
                        gap: 8px;
                        margin-top: 10px;
                        padding: 15px;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 8px;
                    }
                    .preg-res-item {
                        font-size: 18px;
                        line-height: 1.4;
                        color: var(--text-color);
                        border-bottom: 1px dashed var(--panel-border);
                        padding-bottom: 8px;
                    }
                    .preg-res-item:last-child {
                        border-bottom: none;
                        padding-bottom: 0;
                    }
                    .preg-res-highlight {
                        font-weight: bold;
                        font-size: 19px;
                        color: var(--btn-main);
                    }
                </style>

                <div class="preg-container">
                    <div class="preg-title">Калькулятор беременности</div>
                    
                    <div class="preg-input-group">
                        <label class="preg-label">Первый день последней менструации:</label>
                        <input type="date" id="lmp-date-input" class="preg-date-input">
                    </div>
                    
                    <div class="preg-results" id="preg-results-box">
                        <div class="preg-res-item">
                            Срок: <span class="preg-res-highlight" id="res-weeks"></span>
                        </div>
                        <div class="preg-res-item">
                            ПДР: <span class="preg-res-highlight" id="res-due"></span>
                        </div>
                        <div class="preg-res-item">
                            ВДМ: <span class="preg-res-highlight" id="res-vdm"></span>
                        </div>
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const inputLmp = document.getElementById('lmp-date-input');
                const resBox = document.getElementById('preg-results-box');

                const resWeeks = document.getElementById('res-weeks');
                const resDue = document.getElementById('res-due');
                const resVdm = document.getElementById('res-vdm');

                function formatDate(d) {
                    const dd = String(d.getDate()).padStart(2, "0");
                    const mm = String(d.getMonth() + 1).padStart(2, "0");
                    const yyyy = d.getFullYear();
                    return dd + "." + mm + "." + yyyy;
                }

                function recalc() {
                    const lmpValue = inputLmp.value;

                    // Дата не выбрана или не заполнена полностью — скрываем результат
                    if (!lmpValue || lmpValue.length < 10) {
                        resBox.style.display = "none";
                        return;
                    }

                    const lmp = new Date(lmpValue + "T00:00:00");
                    const today = new Date();
                    const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());

                    const diffMs = now - lmp;
                    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

                    // Дата в будущем — скрываем результат
                    if (diffDays < 0) {
                        resBox.style.display = "none";
                        return;
                    }

                    const weeks = Math.floor(diffDays / 7);
                    const days = diffDays % 7;

                    const due = new Date(lmp);
                    due.setDate(due.getDate() + 280);

                    const vdm = getVDM(weeks);

                    resWeeks.innerText = weeks + " недель" + (days > 0 ? " " + days + " дней" : "");
                    resDue.innerText = formatDate(due);
                    resVdm.innerText = vdm;

                    resBox.style.display = "flex";
                }

                // Пересчет при любом изменении даты
                inputLmp.addEventListener('input', recalc);
                inputLmp.addEventListener('change', recalc);
            };

            // Изменен заголовок в шапке на "Срок, ПДР, ВДМ"
            window.openCalculatorPage('Срок, ПДР, ВДМ', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});

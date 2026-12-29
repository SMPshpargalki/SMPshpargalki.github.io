// =========================================================
// Калькулятор: Шоковый индекс Альговера
// Файл: Калькуляторы/Индекс Альговера.js
// =========================================================
(function () {
    const CALC_TITLE = "Шоковый индекс Альговера";

    // ---------- Разметка калькулятора ----------
    const contentHtml = `
        <div class="calc-container" id="si-calc">
            <div class="calc-rows-wrapper">
                <div class="si-field">
                    <label class="calc-label" for="si-hr">ЧСС</label>
                    <div class="si-input-wrap">
                        <input type="number" id="si-hr" class="si-input" inputmode="numeric" min="1" max="300" placeholder="">
                        <span class="si-unit">уд/мин</span>
                    </div>
                </div>

                <div class="si-field">
                    <label class="calc-label" for="si-sbp">Систолическое АД</label>
                    <div class="si-input-wrap">
                        <input type="number" id="si-sbp" class="si-input" inputmode="numeric" min="1" max="300" placeholder="">
                        <span class="si-unit">мм рт.ст.</span>
                    </div>
                </div>
            </div>

            <div class="si-buttons">
                <button type="button" class="si-btn si-btn-calc" id="si-calc-btn">Рассчитать</button>
                <button type="button" class="si-btn si-btn-clear" id="si-clear-btn">Очистить</button>
            </div>

            <div class="calc-result-box" id="si-result" style="display:none;">
                <div class="result-row"><span>Индекс шока (SI)</span><b id="si-value">—</b></div>
                <div class="result-row"><span>Тяжесть шока</span><b id="si-severity">—</b></div>
                <div class="result-row"><span>Объём кровопотери, % ОЦК</span><b id="si-loss">—</b></div>
            </div>

            <div class="calc-result-box si-info">
                <div style="font-weight:700; margin-bottom:6px;">Индекс шока (Shock Index – SI) рассчитывается по формуле:</div>
                <div>SI = ЧСС / Систолическое АД (мм рт. ст.)</div>
                <div style="font-weight:700; margin:10px 0 6px;">Интерпретация</div>
                <table class="si-table">
                    <thead>
                        <tr>
                            <th>Значение индекса</th>
                            <th>Тяжесть шока</th>
                            <th>Объём кровопотери, % ОЦК</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>0.5</td><td>Норма</td><td>—</td></tr>
                        <tr><td>0.6 – 0.8</td><td>Шок I ст</td><td>10%</td></tr>
                        <tr><td>0.9 – 1.2</td><td>Шок II ст</td><td>20%</td></tr>
                        <tr><td>1.3 – 1.4</td><td>Шок III ст</td><td>30%</td></tr>
                        <tr><td>1.5 и более</td><td>Шок IV ст</td><td>более 40%</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // ---------- Стили (добавляются один раз) ----------
    function ensureStyles() {
        if (document.getElementById("si-styles")) return;
        const style = document.createElement("style");
        style.id = "si-styles";
        style.textContent = `
            .si-field { display:flex; flex-direction:column; gap:6px; margin-bottom:12px; }
            .si-input-wrap { display:flex; align-items:stretch; border:1px solid var(--panel-border); border-radius:8px; overflow:hidden; background:var(--panel-bg); }
            .si-input { flex:1 1 auto; border:none; border-radius:0; padding:10px 12px; font-size:17px; background:transparent; color:var(--text-color); outline:none; min-width:0; }
            .si-unit { display:flex; align-items:center; padding:0 12px; font-size:15px; color:var(--text-color); background:var(--panel-sub-bg); border-left:1px solid var(--panel-border); white-space:nowrap; }
            .si-buttons { display:flex; gap:10px; margin:14px 0 10px; }
            .si-btn { flex:1 1 0; padding:14px 16px; border:none; border-radius:10px; font-size:17px; font-weight:600; cursor:pointer; transition:transform .1s, opacity .2s; }
            .si-btn:active { transform:scale(.97); opacity:.9; }
            .si-btn-calc { background-color:var(--btn-main); color:#fff; }
            .si-btn-clear { background-color:var(--panel-sub-bg); color:var(--text-color); border:1px solid var(--panel-border); }
            .si-info { margin-top:12px; }
            .si-table { width:100%; border-collapse:collapse; font-size:14px; margin-top:6px; }
            .si-table th, .si-table td { border:1px solid var(--panel-border); padding:8px 10px; text-align:left; vertical-align:top; }
            .si-table th { background:#2f3e46; color:#fff; font-weight:700; }
            body.dark-theme .si-table th { background:#1f2933; color:#fff; }
            .si-table td { color:var(--text-color); }
        `;
        document.head.appendChild(style);
    }

    // ---------- Логика калькулятора ----------
    function initCalculator() {
        ensureStyles();

        const hrInput = document.getElementById("si-hr");
        const sbpInput = document.getElementById("si-sbp");
        const calcBtn = document.getElementById("si-calc-btn");
        const clearBtn = document.getElementById("si-clear-btn");
        const resultBox = document.getElementById("si-result");
        const valueEl = document.getElementById("si-value");
        const severityEl = document.getElementById("si-severity");
        const lossEl = document.getElementById("si-loss");

        if (!hrInput || !sbpInput || !calcBtn || !clearBtn || !resultBox) return;

        function interpret(si) {
            if (si <= 0.59) return { severity: "Норма", loss: "—" };
            if (si <= 0.89) return { severity: "Шок I ст", loss: "10%" };
            if (si <= 1.29) return { severity: "Шок II ст", loss: "20%" };
            if (si <= 1.49) return { severity: "Шок III ст", loss: "30%" };
            return { severity: "Шок IV ст", loss: "более 40%" };
        }

        function calculate() {
            const hr = parseFloat(hrInput.value.replace(",", "."));
            const sbp = parseFloat(sbpInput.value.replace(",", "."));

            if (!isFinite(hr) || hr <= 0 || !isFinite(sbp) || sbp <= 0) {
                valueEl.textContent = "—";
                severityEl.textContent = "Введите корректные ЧСС и САД";
                lossEl.textContent = "—";
                resultBox.style.display = "block";
                return;
            }

            const si = hr / sbp;
            const siRound = Math.round(si * 100) / 100;
            const { severity, loss } = interpret(siRound);

            valueEl.textContent = siRound.toFixed(2).replace(".", ",");
            severityEl.textContent = severity;
            lossEl.textContent = loss;
            resultBox.style.display = "block";
        }

        function clearAll() {
            hrInput.value = "";
            sbpInput.value = "";
            valueEl.textContent = "—";
            severityEl.textContent = "—";
            lossEl.textContent = "—";
            resultBox.style.display = "none";
            hrInput.focus();
        }

        calcBtn.addEventListener("click", calculate);
        clearBtn.addEventListener("click", clearAll);

        [hrInput, sbpInput].forEach(el => {
            el.addEventListener("keydown", (e) => {
                if (e.key === "Enter") calculate();
            });
        });
    }

    // ---------- Кнопка в списке калькуляторов ----------
    document.addEventListener("DOMContentLoaded", () => {
        ensureStyles();

        const list = document.getElementById("calculators-list");
        if (!list) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "calculator-btn";
        btn.textContent = CALC_TITLE;

        btn.addEventListener("click", () => {
            if (typeof window.openCalculatorPage === "function") {
                window.openCalculatorPage(CALC_TITLE, contentHtml, initCalculator);
            }
        });

        list.appendChild(btn);
    });
})();
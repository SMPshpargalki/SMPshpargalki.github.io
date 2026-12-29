// =========================================================
// Общая функция: оборачивает фрагменты из row.links в <span class="alg-ref">
// =========================================================
window.__prepareAlgRows = function(rows) {
    return (rows || []).map(row => {
        if (!row.links || !row.links.length) return row;

        const wrap = (text) => {
            if (!text) return text;
            let result = text;
            const sorted = row.links
                .filter(link => link.id && link.id.trim() !== '')
                .sort((a, b) => b.text.length - a.text.length);
            sorted.forEach(link => {
                const escaped = link.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const re = new RegExp(escaped, 'g');
                result = result.replace(
                    re,
                    `<span class="alg-ref" data-alg-ref="${link.id}">${link.text}</span>`
                );
            });
            return result;
        };

        return {
            ...row,
            help: wrap(row.help),
            taktika: wrap(row.taktika),
            diag: wrap(row.diag)
        };
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const algorithmRenderContainer = document.getElementById('algorithm-render-container');

    const ALG_SCROLL_PREFIX = 'algScroll:';

    function getScrollKey(title) {
        return ALG_SCROLL_PREFIX + (title || '');
    }
    function loadAlgScroll(title) {
        try {
            const v = sessionStorage.getItem(getScrollKey(title));
            return v ? parseInt(v, 10) || 0 : 0;
        } catch (e) { return 0; }
    }
    function saveAlgScroll(title, value) {
        try {
            sessionStorage.setItem(getScrollKey(title), String(value || 0));
        } catch (e) {}
    }

    function renderAlgorithmTable(title, rows, note) {
        if (!algorithmRenderContainer) return;

        let html = `<h2 class="algorithm-page-title">${title}</h2>`;
        html += `
            <div class="algorithm-zoom-stage" id="algorithm-zoom-stage">
                <div class="algorithm-scroll-wrapper" id="algorithm-scroll-wrapper">
                    <table class="algorithm-table">
                        <thead>
                            <tr>
                                <th class="sticky-col">Диагнозы</th>
                                <th class="slidable-head">
                                    <div class="slide-header-text" id="active-header-text">Объем медицинской помощи</div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        (rows || []).forEach((row) => {
            html += `
                <tr>
                    <td class="sticky-col">${(row.diag || '').replace(/\n/g, '<br>')}</td>
                    <td class="slidable-cell">
                        <div class="swipe-container">
                            <div class="swipe-track">
                                <div class="slide-content active-slide" data-slide="0">
                                    ${(row.help || '').replace(/\n/g, '<br>')}
                                </div>
                                <div class="slide-content" data-slide="1">
                                    ${(row.taktika || '').replace(/\n/g, '<br>')}
                                </div>
                            </div>
                        </div>
                    </td>
                </tr>
            `;
        });
        html += `</tbody></table>`;
        if (note) {
            html += `<div class="algorithm-note" id="algorithm-note" style="display: none;">${note.replace(/\n/g, '<br>')}</div>`;
        }
        html += `
                </div>
            </div>
            <div class="swipe-indicator-container">
                <div class="swipe-dot active"></div>
                <div class="swipe-dot"></div>
            </div>`;

        algorithmRenderContainer.innerHTML = html;

        const stage = algorithmRenderContainer.querySelector('#algorithm-zoom-stage');
        const scrollWrapper = algorithmRenderContainer.querySelector('#algorithm-scroll-wrapper');
        const headerText = algorithmRenderContainer.querySelector('#active-header-text');
        const dots = algorithmRenderContainer.querySelectorAll('.swipe-dot');
        const slideContents = algorithmRenderContainer.querySelectorAll('.slide-content');
        const noteEl = algorithmRenderContainer.querySelector('#algorithm-note');
        const tracks = algorithmRenderContainer.querySelectorAll('.swipe-track');

        // Восстановление сохранённой позиции скролла (если есть)
        const savedScroll = loadAlgScroll(title);
        if (savedScroll > 0) {
            requestAnimationFrame(() => {
                scrollWrapper.scrollTop = savedScroll;
                setTimeout(() => {
                    if (scrollWrapper.scrollHeight >= savedScroll) {
                        scrollWrapper.scrollTop = savedScroll;
                    }
                }, 60);
            });
        }

        // Сохранение позиции при скролле
        let scrollSaveTimer = null;
        scrollWrapper.addEventListener('scroll', () => {
            clearTimeout(scrollSaveTimer);
            scrollSaveTimer = setTimeout(() => {
                saveAlgScroll(title, scrollWrapper.scrollTop);
            }, 100);
        }, { passive: true });

        // ---- Размер шрифта (pinch) ----
        const BASE_FONT = 12;
        let zoom = 1;
        const MIN_ZOOM = 1;
        const MAX_ZOOM = 3;

        function applyFontSize() {
            const size = (BASE_FONT * zoom).toFixed(2);
            scrollWrapper.style.setProperty('--alg-font-size', size + 'px');
        }
        applyFontSize();

        // ---- Слайды (Объем / Тактика) — плавный horizontal scroll ----
        let currentSlide = 0;
        let activeDrag = null;

        function setTrackOffset(track, offset, animated) {
            track.style.transition = animated ? 'transform 0.25s ease' : 'none';
            track.style.transform = `translateX(${offset}px)`;
        }

        function updateSlide(index, animated) {
            currentSlide = index;
            if (headerText) headerText.textContent = (index === 0) ? 'Объем медицинской помощи' : 'Тактика';
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
            slideContents.forEach(el => {
                const isActive = parseInt(el.getAttribute('data-slide')) === index;
                el.classList.toggle('active-slide', isActive);
            });
            tracks.forEach(track => {
                const width = track.parentElement.clientWidth;
                setTrackOffset(track, -index * width, animated);
            });
        }

        requestAnimationFrame(() => updateSlide(0, false));

        window.addEventListener('resize', () => {
            if (!algorithmRenderContainer.isConnected) return;
            updateSlide(currentSlide, false);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => updateSlide(index, true));
        });

        // ---- Жесты: pinch + horizontal drag слайдов ----
        let pinchStartDist = 0;
        let pinchStartZoom = 1;
        let touchStartX = 0;
        let touchStartY = 0;

        function getDistance(touches) {
            const [a, b] = touches;
            return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        }

        stage.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                pinchStartDist = getDistance(e.touches);
                pinchStartZoom = zoom;
                activeDrag = null;
            } else if (e.touches.length === 1) {
                const cell = e.target.closest('.slidable-cell');
                if (!cell) return;
                const track = cell.querySelector('.swipe-track');
                if (!track) return;
                activeDrag = {
                    startX: e.touches[0].clientX,
                    startY: e.touches[0].clientY,
                    dx: 0,
                    track: track,
                    width: cell.clientWidth,
                    index: currentSlide,
                    isHorizontal: false
                };
                touchStartX = e.touches[0].screenX;
                touchStartY = e.touches[0].screenY;
            }
        }, { passive: false });

        stage.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                const dist = getDistance(e.touches);
                if (pinchStartDist > 0) {
                    let newZoom = pinchStartZoom * (dist / pinchStartDist);
                    newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, newZoom));
                    zoom = newZoom;
                    applyFontSize();
                }
                return;
            }

            if (e.touches.length === 1 && activeDrag) {
                const dx = e.touches[0].clientX - activeDrag.startX;
                const dy = e.touches[0].clientY - activeDrag.startY;

                if (!activeDrag.isHorizontal) {
                    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
                        activeDrag.isHorizontal = true;
                        tracks.forEach(t => { t.style.transition = 'none'; });
                    } else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
                        activeDrag = null;
                        return;
                    } else {
                        return;
                    }
                }

                e.preventDefault();
                tracks.forEach(track => {
                    const width = track.parentElement.clientWidth;
                    const baseOffset = -activeDrag.index * width;
                    const nextOffset = baseOffset + dx;
                    setTrackOffset(track, nextOffset, false);
                });
                activeDrag.dx = dx;
            }
        }, { passive: false });

        stage.addEventListener('touchend', (e) => {
            if (e.touches.length < 2) {
                pinchStartDist = 0;
            }

            if (activeDrag && e.touches.length === 0) {
                const dx = activeDrag.dx;
                const threshold = activeDrag.width * 0.2;

                if (activeDrag.isHorizontal) {
                    let nextIndex = activeDrag.index;
                    if (dx < -threshold && activeDrag.index === 0) nextIndex = 1;
                    else if (dx > threshold && activeDrag.index === 1) nextIndex = 0;
                    updateSlide(nextIndex, true);
                    if (nextIndex === activeDrag.index) {
                        updateSlide(nextIndex, true);
                    }
                }
                activeDrag = null;
                touchStartX = 0;
                touchStartY = 0;
            }
        }, { passive: true });

        // ---- Двойной тап — сброс размера шрифта ----
        let lastTapTime = 0;
        stage.addEventListener('touchend', (e) => {
            if (e.touches.length === 0 && zoom > 1) {
                const now = Date.now();
                if (now - lastTapTime < 300) {
                    zoom = 1;
                    applyFontSize();
                }
                lastTapTime = now;
            }
        }, { passive: true });

        // ---- Note (появление в конце прокрутки, БЕЗ автопрокрутки вниз) ----
        if (noteEl) {
            let noteShown = false;
            const checkNoteVisibility = () => {
                if (noteShown) return;
                const fitsWithoutScroll = scrollWrapper.scrollHeight <= scrollWrapper.clientHeight + 1;
                const atBottom = scrollWrapper.scrollTop + scrollWrapper.clientHeight >= scrollWrapper.scrollHeight - 10;
                if (atBottom || fitsWithoutScroll) {
                    noteShown = true;
                    noteEl.style.display = 'block';
                    // Автоскролл убран: позиция остаётся наверху (0)
                }
            };
            scrollWrapper.addEventListener('scroll', checkNoteVisibility, { passive: true });
            setTimeout(checkNoteVisibility, 50);
        }
    }

    window.renderAlgorithmTable = renderAlgorithmTable;
});
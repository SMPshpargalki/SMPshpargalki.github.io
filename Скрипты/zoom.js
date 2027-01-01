document.addEventListener('DOMContentLoaded', () => {
    const APP_ZOOM_MAX = 4;

    /* =========================================================
       ZOOM картинок и таблиц (как было)
       ========================================================= */
    function initAppZoom(wrap) {
        if (wrap.dataset.zoomInit === '1') return;
        wrap.dataset.zoomInit = '1';

        const inner = wrap.querySelector('.zoom-table-inner') || wrap.querySelector('.zoom-img-inner');
        if (!inner) return;
        const img = inner.querySelector('img');
        const isImage = !!img;

        let scale = 1, fitScale = 1, naturalW = 0, naturalH = 0, offsetX = 0;
        let pinchStartDist = 0, pinchStartScale = 1;
        let panStartX = 0, panStartY = 0, panBaseOffset = 0;
        let touchMode = null;

        function measure() {
            if (isImage) {
                if (img.naturalWidth > 0) {
                    naturalW = img.naturalWidth;
                    naturalH = img.naturalHeight;
                } else {
                    naturalW = wrap.clientWidth || 1;
                    naturalH = 1;
                }
            } else {
                inner.style.width = '900px';
                naturalW = inner.offsetWidth;
                naturalH = inner.offsetHeight;
            }
            fitScale = Math.min(1, (wrap.clientWidth || 1) / naturalW);
            scale = fitScale;
            offsetX = 0;
        }

        function maxOffsetX() {
            return Math.max(0, naturalW * scale - wrap.clientWidth);
        }

        function apply() {
            if (isImage && scale <= fitScale * 1.001) {
                inner.style.width = wrap.clientWidth + 'px';
                img.style.width = '100%';
                img.style.height = 'auto';
                inner.style.transform = 'none';
                inner.style.transformOrigin = 'top left';
                wrap.style.height = '';
                return;
            }
            offsetX = Math.min(Math.max(offsetX, -maxOffsetX()), 0);
            inner.style.transformOrigin = 'top left';
            if (isImage) {
                inner.style.width = naturalW + 'px';
                img.style.width = naturalW + 'px';
                img.style.height = 'auto';
            }
            inner.style.transform = `translateX(${offsetX}px) scale(${scale})`;
            wrap.style.height = (naturalH * scale) + 'px';
        }

        function setScale(newScale, cx) {
            const wr = wrap.getBoundingClientRect();
            const anchorX = (cx !== undefined) ? (cx - wr.left) : wr.width / 2;
            const k = newScale / scale;
            offsetX = anchorX - (anchorX - offsetX) * k;
            scale = Math.min(Math.max(newScale, fitScale), APP_ZOOM_MAX);
            apply();
        }

        function reset() { scale = fitScale; offsetX = 0; apply(); }

        function boot() { measure(); requestAnimationFrame(apply); }

        if (isImage && !img.complete) {
            img.addEventListener('load', boot, { once: true });
            img.addEventListener('error', boot, { once: true });
            measure();
            requestAnimationFrame(apply);
        } else {
            boot();
        }

        window.addEventListener('resize', () => {
            if (!wrap.isConnected) return;
            measure();
            apply();
        });

        wrap.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                touchMode = 'pinch';
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                pinchStartDist = Math.hypot(dx, dy);
                pinchStartScale = scale;
            } else if (e.touches.length === 1) {
                touchMode = 'pending';
                panStartX = e.touches[0].clientX;
                panStartY = e.touches[0].clientY;
                panBaseOffset = offsetX;
            }
        }, { passive: true });

        wrap.addEventListener('touchmove', (e) => {
            if (touchMode === 'pinch' && e.touches.length === 2) {
                e.preventDefault();
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                const dist = Math.hypot(dx, dy);
                if (pinchStartDist > 0) {
                    setScale(pinchStartScale * (dist / pinchStartDist),
                        (e.touches[0].clientX + e.touches[1].clientX) / 2);
                }
            } else if (touchMode === 'pending' && e.touches.length === 1) {
                const dx = e.touches[0].clientX - panStartX;
                const dy = e.touches[0].clientY - panStartY;
                if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8 && maxOffsetX() > 0) {
                    touchMode = 'pan-h';
                } else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
                    touchMode = 'page';
                }
            } else if (touchMode === 'pan-h' && e.touches.length === 1) {
                e.preventDefault();
                offsetX = panBaseOffset + (e.touches[0].clientX - panStartX);
                apply();
            }
        }, { passive: false });

        wrap.addEventListener('touchend', (e) => { if (e.touches.length === 0) touchMode = null; });

        let lastTap = 0;
        wrap.addEventListener('click', () => {
            const now = Date.now();
            if (now - lastTap < 300) reset();
            lastTap = now;
        });
    }

    window.initAppZoom = initAppZoom;

    /* =========================================================
       ZOOM ТЕКСТА в шаблонах и шпаргалках (pinch двумя пальцами)
       Увеличивает только шрифт, не картинки/структуру.
       Инициализируется НА КОНКРЕТНОМ .app-doc-container,
       поэтому в приложениях (где initDocTextZoom не вызывается)
       зум текста полностью отсутствует.
       ========================================================= */
    const DOC_ZOOM_MIN = 1;
    const DOC_ZOOM_MAX = 3;
    const DOC_BASE_FONT = 16; // px

    function initDocTextZoom(page) {
        if (!page) return;
        const container = page.querySelector('.app-doc-container');
        if (!container) return;
        if (container.dataset.docZoomInit === '1') return;
        container.dataset.docZoomInit = '1';

        let zoom = 1;
        let pinchStartDist = 0;
        let pinchStartZoom = 1;

        function applyZoom() {
            container.style.setProperty('--doc-font-size', (DOC_BASE_FONT * zoom).toFixed(2) + 'px');
        }

        function getDistance(touches) {
            const [a, b] = touches;
            return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        }

        container.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                // Если оба пальца на картинке/таблице в zoom-обёртке — не мешаем initAppZoom
                if (e.target.closest('.zoom-table-wrap')) return;
                e.preventDefault();
                pinchStartDist = getDistance(e.touches);
                pinchStartZoom = zoom;
            }
        }, { passive: false });

        container.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                if (e.target.closest('.zoom-table-wrap')) return;
                e.preventDefault();
                const dist = getDistance(e.touches);
                if (pinchStartDist > 0) {
                    let newZoom = pinchStartZoom * (dist / pinchStartDist);
                    newZoom = Math.min(DOC_ZOOM_MAX, Math.max(DOC_ZOOM_MIN, newZoom));
                    zoom = newZoom;
                    applyZoom();
                }
            }
        }, { passive: false });

        container.addEventListener('touchend', (e) => {
            if (e.touches.length < 2) pinchStartDist = 0;
        }, { passive: true });

        // Двойной тап — сброс
        let lastTap = 0;
        container.addEventListener('touchend', (e) => {
            if (e.touches.length === 0 && zoom > 1) {
                const now = Date.now();
                if (now - lastTap < 300) {
                    zoom = 1;
                    applyZoom();
                }
                lastTap = now;
            }
        }, { passive: true });

        applyZoom();
    }

    window.initDocTextZoom = initDocTextZoom;
});
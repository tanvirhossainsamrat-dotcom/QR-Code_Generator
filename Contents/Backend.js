
        /* =========================================================
           1. DOM REFERENCES & STATE
        ========================================================= */
        const htmlEl = document.documentElement;
        const themeToggle = document.getElementById('theme-toggle');
        const iconSun = document.getElementById('icon-sun');
        const iconMoon = document.getElementById('icon-moon');
        const themeLabel = document.getElementById('theme-label');

        const mainCard = document.getElementById('main-card');
        const contentLayout = document.getElementById('content-layout');
        const qrTextInput = document.getElementById('qr-text');
        const newlineBtn = document.getElementById('newline-btn');
        const qrColorInput = document.getElementById('qr-color');
        const qrColorHex = document.getElementById('qr-color-hex');
        const generateBtn = document.getElementById('generate-btn');
        const downloadBtn = document.getElementById('download-btn');
        const controlsPanel = document.getElementById('controls-panel');
        const resultContainer = document.getElementById('result-container');
        const qrcodeContainer = document.getElementById('qrcode');
        const exportQrContainer = document.getElementById('export-qrcode');
        const errorMsg = document.getElementById('error-msg');

        const cardPreview = document.getElementById('card-preview');
        const cardEyebrow = document.getElementById('card-eyebrow');
        const qrFrame = document.getElementById('qr-frame');
        const themeGrid = document.getElementById('theme-grid');
        const activeThemeName = document.getElementById('active-theme-name');

        const ratioToggleBtn = document.getElementById('ratio-toggle-btn');
        const ratioLabel = document.getElementById('ratio-label');
        const ratioIcon = document.getElementById('ratio-icon');

        const resSlider = document.getElementById('qr-resolution');
        const resInput = document.getElementById('qr-resolution-input');
        const downloadResLabel = document.getElementById('download-res-label');

        let currentText = '';
        let currentColor = '#111827';
        let currentResolution = 1000;
        let currentCardTheme = 'classic';
        let customText = '';
        let aspectRatio = 'original'; // 'original' | '9:16'
        let hasGenerated = false;

        /* Card Theme Catalog */
        const CARD_THEMES = [
            { id: 'none',    label: 'None',    eyebrow: '',               bg: null },
            { id: 'classic', label: 'Classic', eyebrow: 'SCAN ME',        bg: ['#fffdf9', '#fffdf9'], text: '#1c1917', border: '#e5e0d5', radius: 36 },
            { id: 'funky',   label: 'Funky',   eyebrow: 'SCAN THIS!',     bg: ['#facc15', '#a855f7'], text: '#111827', border: '#111827', radius: 42 },
            { id: 'pop',     label: 'Pop',     eyebrow: 'POP & SCAN',     bg: ['#ff2e63', '#ff2e63'], text: '#ffde59', border: '#0f172a', radius: 28, shadow: '#08d9d6', dots: 'rgba(255,255,255,0.25)', pillBg: '#0f172a' },
            { id: 'dark',    label: 'Dark',    eyebrow: 'SCAN TO OPEN',   bg: ['#18181b', '#09090b'], text: '#f4f4f5', border: '#3f3f46', radius: 36 },
            { id: 'mint',    label: 'Mint',    eyebrow: 'FRESH LINK',     bg: ['#ecfdf5', '#10b981'], text: '#065f46', border: '#059669', radius: 48, innerRing: 'rgba(255,255,255,0.55)', pillBg: 'rgba(255,255,255,0.72)' },
            { id: 'ticket',  label: 'Ticket',  eyebrow: 'ADMIT ONE',      bg: ['#fffbeb', '#fde68a'], text: '#78350f', border: '#92400e', radius: 24, ticket: true },
            { id: 'sunset',  label: 'Sunset',  eyebrow: 'GOLDEN HOUR',    bg: ['#ff7e5f', '#f43f5e'], text: '#ffffff', border: 'rgba(255,255,255,0.4)', radius: 40 },
            { id: 'neon',    label: 'Neon',    eyebrow: 'CYBER SCAN',     bg: ['#07070a', '#07070a'], text: '#67e8f9', border: '#22d3ee', radius: 36, glow: '#22d3ee' },
            { id: 'comics',  label: 'Comics',  eyebrow: 'BOOM! SCAN IT!', bg: ['#ffe600', '#ffe600'], text: '#ffffff', border: '#111827', radius: 14, shadow: '#111827', dots: 'rgba(245,158,11,0.65)', pillBg: '#ef4444' },
            { id: 'film',    label: 'Film',    eyebrow: 'FRAME 01',       bg: ['#18181b', '#09090b'], text: '#f59e0b', border: '#3f3f46', radius: 16, film: true },
            { id: 'movie',   label: 'Movie',   eyebrow: 'NOW SHOWING',    bg: ['#1e1b4b', '#09090b'], text: '#fde68a', border: 'rgba(253,230,138,0.4)', radius: 24 },
            { id: 'noir',    label: 'Noir',    eyebrow: 'CASE FILE',      bg: ['#171717', '#050505'], text: '#f5f5f5', border: '#a3a3a3', radius: 8, innerRing: '#525252', noirLines: true },
            { id: 'palm',    label: 'Palm',    eyebrow: 'COAST NIGHT',    bg: ['#2e0854', '#fb7185'], text: '#fef08a', border: '#22d3ee', radius: 38, glow: '#22d3ee' },
            { id: 'mirage',  label: 'Mirage',  eyebrow: 'DUNE PASS',      bg: ['#1c1108', '#d97706'], text: '#fde68a', border: '#f59e0b', radius: 22, innerRing: 'rgba(252,211,77,0.28)' },
            { id: 'doom',    label: 'Doom',    eyebrow: 'IRON REIGN',     bg: ['#052e16', '#09090b'], text: '#bbf7d0', border: '#22c55e', radius: 26, glow: '#22c55e', innerRing: 'rgba(161,161,170,0.3)' }
        ];

        /* =========================================================
           2. DARK / LIGHT MODE TOGGLE (DARK IS DEFAULT)
        ========================================================= */
        function syncThemeUI() {
            const isDark = htmlEl.classList.contains('dark');
            iconSun.classList.toggle('hidden', !isDark);
            iconMoon.classList.toggle('hidden', isDark);
            themeLabel.textContent = isDark ? 'Light' : 'Dark';
        }
        syncThemeUI();

        themeToggle.addEventListener('click', () => {
            htmlEl.classList.toggle('dark');
            syncThemeUI();
        });

        /* =========================================================
           3. BUILD CARD THEME SELECTOR & REAL-TIME APPLICATION
        ========================================================= */
        function buildThemeButtons() {
            themeGrid.innerHTML = '';
            CARD_THEMES.forEach((theme) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.dataset.themeId = theme.id;
                btn.textContent = theme.label;
                btn.className = `theme-btn px-2 py-1.5 text-[11px] font-semibold rounded-lg border border-[#d6d0c4] dark:border-zinc-700/80 bg-[#f9f7f2] dark:bg-zinc-950/60 text-[#44403c] dark:text-zinc-300 hover:border-[#ea580c] transition-all cursor-pointer truncate ${theme.id === currentCardTheme ? 'active' : ''}`;
                btn.addEventListener('click', () => applyCardTheme(theme.id));
                themeGrid.appendChild(btn);
            });
        }

        function applyCardTheme(themeId) {
            currentCardTheme = themeId;
            const theme = CARD_THEMES.find((t) => t.id === themeId) || CARD_THEMES[1];
            activeThemeName.textContent = theme.label;

            document.querySelectorAll('.theme-btn').forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.themeId === themeId);
            });

            CARD_THEMES.forEach((t) => cardPreview.classList.remove(`card-${t.id}`));
            cardPreview.classList.add(`card-${themeId}`);

            if (themeId === 'none') {
                cardEyebrow.classList.add('hidden');
                qrFrame.className = 'bg-white p-3 rounded-xl shadow-md inline-block';
            } else {
                cardEyebrow.classList.remove('hidden');
                cardEyebrow.textContent = customText.trim() ? customText : theme.eyebrow;
                qrFrame.className = 'bg-white p-2.5 rounded-xl shadow-sm inline-block';
            }
        }
        buildThemeButtons();

        /* =========================================================
           3B. INLINE CUSTOM WRITING ON CARD CLICK
        ========================================================= */
        cardPreview.addEventListener('click', () => {
            if (currentCardTheme === 'none') {
                return;
            }
            cardEyebrow.focus();
        });

        cardEyebrow.addEventListener('input', () => {
            customText = cardEyebrow.textContent;
        });

        cardEyebrow.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                cardEyebrow.blur();
            }
        });

        cardEyebrow.addEventListener('blur', () => {
            const trimmed = cardEyebrow.textContent.trim();
            if (!trimmed) {
                customText = '';
                const theme = CARD_THEMES.find((t) => t.id === currentCardTheme) || CARD_THEMES[1];
                cardEyebrow.textContent = theme.eyebrow;
            } else {
                customText = trimmed;
                cardEyebrow.textContent = trimmed;
            }
        });

        /* =========================================================
           3C. ASPECT RATIO TOGGLE (ORIGINAL / 9:16)
        ========================================================= */
        ratioToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            aspectRatio = aspectRatio === 'original' ? '9:16' : 'original';
            const isStory = aspectRatio === '9:16';

            cardPreview.classList.toggle('ratio-9-16', isStory);
            ratioLabel.textContent = isStory ? '9:16' : 'Original';
            ratioIcon.innerHTML = isStory
                ? '<rect x="7" y="2.5" width="10" height="19" rx="2"/>'
                : '<rect x="4" y="5" width="16" height="14" rx="2"/>';
        });

        /* =========================================================
           4. REAL-TIME QR COLOR & RENDERING
        ========================================================= */
        function renderPreviewQR() {
            if (!currentText) return;
            qrcodeContainer.innerHTML = '';
            try {
                new QRCode(qrcodeContainer, {
                    text: currentText,
                    width: 400,
                    height: 400,
                    colorDark: currentColor,
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
            } catch (err) {
                errorMsg.textContent = 'Could not generate QR code. Please try shorter text.';
                errorMsg.classList.remove('hidden');
            }
        }

        qrColorInput.addEventListener('input', (e) => {
            currentColor = e.target.value;
            qrColorHex.textContent = currentColor.toUpperCase();
            if (hasGenerated) {
                renderPreviewQR();
            }
        });

        document.querySelectorAll('.swatch-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const hex = btn.dataset.swatch;
                qrColorInput.value = hex;
                currentColor = hex;
                qrColorHex.textContent = hex.toUpperCase();
                if (hasGenerated) {
                    renderPreviewQR();
                }
            });
        });

        /* =========================================================
           5. GENERATE QR CODE & COMPACT DESKTOP EXPANSION
        ========================================================= */
        function generateQR() {
            const text = qrTextInput.value.trim();

            if (!text) {
                errorMsg.textContent = 'Please enter a URL or some text before generating.';
                errorMsg.classList.remove('hidden');
                qrTextInput.focus();
                return;
            }

            errorMsg.classList.add('hidden');
            currentText = text;
            hasGenerated = true;

            mainCard.classList.remove('max-w-[440px]');
            mainCard.classList.add('max-w-[780px]');
            contentLayout.classList.add('md:grid-cols-[1fr_290px]');

            controlsPanel.classList.remove('hidden');
            resultContainer.classList.remove('hidden');
            resultContainer.classList.add('flex');

            applyCardTheme(currentCardTheme);
            renderPreviewQR();
        }

        qrTextInput.addEventListener('input', () => {
            if (!errorMsg.classList.contains('hidden')) {
                errorMsg.classList.add('hidden');
            }
        });

        function insertNewLine() {
            const start = qrTextInput.selectionStart ?? qrTextInput.value.length;
            const end = qrTextInput.selectionEnd ?? qrTextInput.value.length;
            const value = qrTextInput.value;
            qrTextInput.value = value.substring(0, start) + '\n' + value.substring(end);
            qrTextInput.selectionStart = qrTextInput.selectionEnd = start + 1;
            qrTextInput.focus();
        }

        newlineBtn.addEventListener('click', insertNewLine);

        qrTextInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.code === 'Space') {
                e.preventDefault();
                insertNewLine();
                return;
            }
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                generateQR();
            }
        });

        generateBtn.addEventListener('click', generateQR);

        /* =========================================================
           6. RESOLUTION SYNC (200px - 4000px)
        ========================================================= */
        function updateResolution(val) {
            let parsed = parseInt(val, 10);
            if (isNaN(parsed)) return;
            parsed = Math.max(200, Math.min(4000, parsed));
            currentResolution = parsed;
            resSlider.value = parsed;
            resInput.value = parsed;
            downloadResLabel.textContent = `${parsed}px`;
        }

        resSlider.addEventListener('input', (e) => updateResolution(e.target.value));
        resInput.addEventListener('input', (e) => {
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val) && val >= 200 && val <= 4000) {
                currentResolution = val;
                resSlider.value = val;
                downloadResLabel.textContent = `${val}px`;
            }
        });
        resInput.addEventListener('blur', (e) => updateResolution(e.target.value || 1000));

        /* =========================================================
           7. HIGH-RES CARD + QR CANVAS PNG EXPORT
        ========================================================= */
        function drawRoundedRect(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }

        function wrapTextLines(ctx, text, maxWidth) {
            const words = text.split(/\s+/);
            const lines = [];
            let line = '';
            for (const word of words) {
                const testLine = line ? `${line} ${word}` : word;
                if (ctx.measureText(testLine).width > maxWidth && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = testLine;
                }
            }
            if (line) lines.push(line);
            return lines;
        }

        function exportStyledCardPNG(qrCanvas) {
            const theme = CARD_THEMES.find((t) => t.id === currentCardTheme) || CARD_THEMES[0];
            const size = currentResolution;
            const isStory = aspectRatio === '9:16';

            if (theme.id === 'none' && !isStory) {
                return qrCanvas.toDataURL('image/png');
            }

            const padX = Math.round(size * 0.14);
            const padTop = Math.round(size * 0.17);
            const padBottom = Math.round(size * 0.10);
            const framePad = Math.round(size * 0.045);
            const margin = Math.round(size * 0.06);

            const cardW = size + framePad * 2 + padX * 2;
            const baseCardH = size + framePad * 2 + padTop + padBottom;
            const totalW = cardW + margin * 2;
            const totalH = isStory ? Math.round((totalW * 16) / 9) : baseCardH + margin * 2;
            const cardH = isStory ? totalH - margin * 2 : baseCardH;

            const canvas = document.createElement('canvas');
            canvas.width = totalW;
            canvas.height = totalH;
            const ctx = canvas.getContext('2d');

            const cx = margin;
            const cy = margin;

            // If theme is None in 9:16 mode, center the white-framed QR cleanly
            if (theme.id === 'none') {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, totalW, totalH);
                const qrX = Math.round((totalW - size) / 2);
                const qrY = Math.round((totalH - size) / 2);
                ctx.drawImage(qrCanvas, qrX, qrY, size, size);
                return canvas.toDataURL('image/png');
            }

            const radius = Math.round((theme.radius || 28) * (size / 500));

            if (theme.shadow || theme.id === 'funky') {
                ctx.save();
                ctx.fillStyle = theme.shadow || '#111827';
                drawRoundedRect(ctx, cx + Math.round(size * 0.025), cy + Math.round(size * 0.025), cardW, cardH, radius);
                ctx.fill();
                ctx.restore();
            }

            if (theme.glow) {
                ctx.save();
                ctx.shadowColor = theme.glow;
                ctx.shadowBlur = Math.round(size * 0.065);
                drawRoundedRect(ctx, cx, cy, cardW, cardH, radius);
                ctx.fillStyle = theme.bg[0];
                ctx.fill();
                ctx.restore();
            }

            // Card background fill (clipped for patterns)
            ctx.save();
            drawRoundedRect(ctx, cx, cy, cardW, cardH, radius);
            const grad = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH);
            grad.addColorStop(0, theme.bg[0]);
            grad.addColorStop(1, theme.bg[1]);
            ctx.fillStyle = grad;
            ctx.fill();
            ctx.clip();

            // Halftone dots pattern for Pop & Comics
            if (theme.dots) {
                ctx.fillStyle = theme.dots;
                const step = Math.round(size * 0.032);
                const rDot = Math.max(2, Math.round(size * 0.005));
                for (let y = cy; y < cy + cardH; y += step) {
                    for (let x = cx; x < cx + cardW; x += step) {
                        ctx.beginPath();
                        ctx.arc(x, y, rDot, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }
            ctx.restore();

            // Outer border
            ctx.save();
            drawRoundedRect(ctx, cx, cy, cardW, cardH, radius);
            ctx.lineWidth = Math.max(3, Math.round(size * (theme.id === 'comics' || theme.id === 'pop' || theme.id === 'funky' ? 0.012 : 0.007)));
            ctx.strokeStyle = theme.border;
            ctx.stroke();
            ctx.restore();

            // Optional inner accent ring
            if (theme.innerRing) {
                ctx.save();
                const inset = Math.round(size * 0.018);
                drawRoundedRect(ctx, cx + inset, cy + inset, cardW - inset * 2, cardH - inset * 2, Math.max(4, radius - inset));
                ctx.lineWidth = Math.max(2, Math.round(size * 0.005));
                ctx.strokeStyle = theme.innerRing;
                ctx.stroke();
                ctx.restore();
            }

            // Film sprocket holes
            if (theme.film) {
                ctx.fillStyle = 'rgba(244, 244, 245, 0.85)';
                const holeW = Math.round(size * 0.03);
                const holeH = Math.round(size * 0.044);
                const step = Math.round(size * 0.088);
                for (let y = cy + step * 0.45; y < cy + cardH - holeH; y += step) {
                    ctx.fillRect(cx + Math.round(size * 0.028), y, holeW, holeH);
                    ctx.fillRect(cx + cardW - holeW - Math.round(size * 0.028), y, holeW, holeH);
                }
            }

            // Vertical anchor for QR frame & eyebrow text (centered nicely in 9:16 mode)
            const fw = size + framePad * 2;
            const fh = size + framePad * 2;
            const fx = cx + padX;
            const fy = isStory
                ? Math.round(cy + (cardH - fh) / 2 + size * 0.09)
                : cy + padTop;

            const eyebrowText = customText.trim() || theme.eyebrow;
            const eyebrowFont = theme.id === 'comics' ? 'Bangers' : (theme.id === 'film' || theme.id === 'noir' ? 'monospace' : '"Plus Jakarta Sans", sans-serif');
            let fontSize = Math.round(size * 0.054);
            ctx.font = `800 ${fontSize}px ${eyebrowFont}`;
            const maxLabelW = cardW - padX * 1.4;
            let lines = wrapTextLines(ctx, eyebrowText, maxLabelW);
            if (lines.length > 2) {
                fontSize = Math.round(size * 0.042);
                ctx.font = `800 ${fontSize}px ${eyebrowFont}`;
                lines = wrapTextLines(ctx, eyebrowText, maxLabelW);
            }
            const lineHeight = Math.round(fontSize * 1.25);
            const totalTextH = lines.length * lineHeight;
            const labelY = isStory
                ? fy - Math.round(size * 0.11) - Math.round((totalTextH - lineHeight) / 2)
                : cy + padTop * 0.52;

            // Ticket dashed divider line
            if (theme.ticket) {
                ctx.save();
                ctx.setLineDash([Math.round(size * 0.025), Math.round(size * 0.016)]);
                ctx.strokeStyle = '#b45309';
                ctx.lineWidth = Math.max(2, Math.round(size * 0.006));
                const divY = labelY + Math.round(totalTextH * 0.65);
                ctx.beginPath();
                ctx.moveTo(cx + padX * 0.35, divY);
                ctx.lineTo(cx + cardW - padX * 0.35, divY);
                ctx.stroke();
                ctx.restore();
            }

            // Noir horizontal lines around eyebrow
            if (theme.noirLines) {
                ctx.save();
                ctx.strokeStyle = '#525252';
                ctx.lineWidth = Math.max(2, Math.round(size * 0.004));
                const topLineY = labelY - Math.round(totalTextH * 0.58);
                const botLineY = labelY + Math.round(totalTextH * 0.58);
                ctx.beginPath();
                ctx.moveTo(cx + padX, topLineY);
                ctx.lineTo(cx + cardW - padX, topLineY);
                ctx.moveTo(cx + padX, botLineY);
                ctx.lineTo(cx + cardW - padX, botLineY);
                ctx.stroke();
                ctx.restore();
            }

            // Eyebrow label (with optional pill background for Pop, Mint, Comics)
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            if (theme.pillBg) {
                const maxLineW = Math.max(...lines.map((l) => ctx.measureText(l).width));
                const pillW = Math.min(cardW - padX * 0.8, maxLineW + Math.round(size * 0.08));
                const pillH = totalTextH + Math.round(fontSize * 0.65);
                ctx.save();
                ctx.fillStyle = theme.pillBg;
                drawRoundedRect(ctx, cx + (cardW - pillW) / 2, labelY - pillH / 2, pillW, pillH, theme.id === 'comics' ? 6 : pillH / 2);
                ctx.fill();
                if (theme.id === 'comics') {
                    ctx.lineWidth = Math.max(2, Math.round(size * 0.007));
                    ctx.strokeStyle = '#111827';
                    ctx.stroke();
                }
                ctx.restore();
            }

            ctx.fillStyle = theme.text;
            const startY = labelY - ((lines.length - 1) * lineHeight) / 2;
            lines.forEach((line, idx) => {
                ctx.fillText(line, cx + cardW / 2, startY + idx * lineHeight);
            });

            // White QR frame
            ctx.fillStyle = '#ffffff';
            drawRoundedRect(ctx, fx, fy, fw, fh, Math.round(size * 0.04));
            ctx.fill();

            ctx.drawImage(qrCanvas, fx + framePad, fy + framePad, size, size);

            return canvas.toDataURL('image/png');
        }

        function downloadPNG() {
            if (!currentText) return;
            exportQrContainer.innerHTML = '';

            try {
                new QRCode(exportQrContainer, {
                    text: currentText,
                    width: currentResolution,
                    height: currentResolution,
                    colorDark: currentColor,
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });

                setTimeout(() => {
                    const qrCanvas = exportQrContainer.querySelector('canvas');
                    const qrImg = exportQrContainer.querySelector('img');
                    let dataUrl = '';

                    if (qrCanvas) {
                        dataUrl = exportStyledCardPNG(qrCanvas);
                    } else if (qrImg && qrImg.src) {
                        dataUrl = qrImg.src;
                    }

                    if (!dataUrl) return;

                    const link = document.createElement('a');
                    link.href = dataUrl;
                    link.download = `tanvir-qr-${currentCardTheme}-${aspectRatio === '9:16' ? '9x16-' : ''}${currentResolution}px.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }, 70);
            } catch (err) {
                errorMsg.textContent = 'Failed to export PNG. Try a slightly lower resolution.';
                errorMsg.classList.remove('hidden');
            }
        }

        downloadBtn.addEventListener('click', downloadPNG);

/* ==========================================================================
   OUTR LAB COVER GENERATOR - JAVASCRIPT ENGINE
   Real-time Preview & Vector PDF Export
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Form Inputs
    const labNameInput = document.getElementById('labNameInput');
    const docTypeInput = document.getElementById('docTypeInput');
    const degreeBranchInput = document.getElementById('degreeBranchInput');
    const semesterInput = document.getElementById('semesterInput');
    const submittedByLabelInput = document.getElementById('submittedByLabelInput');
    const studentNameInput = document.getElementById('studentNameInput');
    const regNoInput = document.getElementById('regNoInput');
    const groupInput = document.getElementById('groupInput');
    const sectionInput = document.getElementById('sectionInput');
    const departmentInput = document.getElementById('departmentInput');
    const universityInput = document.getElementById('universityInput');
    const addressInput = document.getElementById('addressInput');

    // DOM Elements - Preview Canvas
    const coverSheet = document.getElementById('coverSheet');
    const prevLabName = document.getElementById('prevLabName');
    const prevDocType = document.getElementById('prevDocType');
    const prevDegreeBranch = document.getElementById('prevDegreeBranch');
    const prevSemester = document.getElementById('prevSemester');
    const prevSubmittedByLabel = document.getElementById('prevSubmittedByLabel');
    const prevStudentNameVal = document.getElementById('prevStudentNameVal');
    const prevRegNoVal = document.getElementById('prevRegNoVal');
    const prevGroupVal = document.getElementById('prevGroupVal');
    const prevSectionVal = document.getElementById('prevSectionVal');
    const prevSectionRow = document.getElementById('prevSectionRow');
    const prevDepartment = document.getElementById('prevDepartment');
    const prevUniversity = document.getElementById('prevUniversity');
    const prevAddress = document.getElementById('prevAddress');

    // Action Buttons
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    const printBtn = document.getElementById('printBtn');
    const resetBtn = document.getElementById('resetBtn');
    const coverForm = document.getElementById('coverForm');
    if (coverForm) {
        coverForm.addEventListener('submit', (e) => e.preventDefault());
    }

    // Zoom Controls & Responsive Elements
    const paperViewport = document.getElementById('paperViewport');
    const sheetWrapper = document.getElementById('sheetWrapper');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomFitBtn = document.getElementById('zoomFitBtn');
    const zoomLevelEl = document.getElementById('zoomLevel');
    const tabFormBtn = document.getElementById('tabFormBtn');
    const tabPreviewBtn = document.getElementById('tabPreviewBtn');
    const mobileBackToFormBtn = document.getElementById('mobileBackToFormBtn');
    const sidebar = document.getElementById('sidebar');
    const previewArea = document.getElementById('previewArea');

    let currentZoom = 1.0;

    // ==========================================================================
    // Real-time Preview Synchronization
    // ==========================================================================

    function updatePreview() {
        // Sync text content
        prevLabName.textContent = labNameInput.value.trim() || 'LAB NAME';
        prevDocType.textContent = docTypeInput.value.trim() || 'LAB RECORD';

        const branchVal = degreeBranchInput.value.trim();
        let formattedBranch = 'B.TECH';
        if (branchVal && branchVal.toUpperCase() !== 'BRANCH NAME') {
            const cleanBranch = branchVal.replace(/^B\.?\s*TECH(?:\s+|$)/i, '').trim();
            formattedBranch = cleanBranch ? `B.TECH ${cleanBranch.toUpperCase()}` : 'B.TECH';
        } else {
            formattedBranch = 'B.TECH';
        }
        prevDegreeBranch.textContent = formattedBranch;

        const semVal = semesterInput.value.trim();
        if (semVal) {
            prevSemester.textContent = semVal;
            prevSemester.classList.remove('hidden');
            semesterInput.classList.remove('is-placeholder');
        } else {
            prevSemester.textContent = '';
            prevSemester.classList.add('hidden');
            semesterInput.classList.add('is-placeholder');
        }

        prevSubmittedByLabel.textContent = submittedByLabelInput.value.trim() || 'SUBMITTED BY :';
        
        const nameVal = studentNameInput.value.trim();
        const cleanName = nameVal ? nameVal.replace(/^NAME(?:\s*[-:]\s*|\s+)/i, '').trim() : '';
        if (prevStudentNameVal) prevStudentNameVal.textContent = cleanName;
        
        const regVal = regNoInput.value.trim();
        const cleanReg = regVal ? regVal.replace(/^REGD(?:\s*NO\.?)?(?:\s*[-:]\s*|\s+)/i, '').trim() : '';
        if (prevRegNoVal) prevRegNoVal.textContent = cleanReg;
        
        const groupVal = groupInput.value.trim();
        const cleanGroup = groupVal ? groupVal.replace(/^GROUP(?:\s*[-:]\s*|\s+)/i, '').trim() : '';
        if (prevGroupVal) prevGroupVal.textContent = cleanGroup;

        const sectionVal = sectionInput.value.trim();
        if (sectionVal) {
            const cleanSection = sectionVal.replace(/^SECTION(?:\s*[-:]\s*|\s+)/i, '').trim();
            if (prevSectionVal) prevSectionVal.textContent = cleanSection;
            prevSectionRow?.classList.remove('hidden');
        } else {
            prevSectionRow?.classList.add('hidden');
        }

        const deptVal = departmentInput.value.trim();
        let formattedDept = 'DEPARTMENT OF';
        if (deptVal && deptVal.toUpperCase() !== 'BRANCH NAME') {
            const cleanDept = deptVal.replace(/^DEPARTMENT\s+OF\s+/i, '').replace(/^DEPARTMENT\s+/i, '').trim();
            formattedDept = cleanDept && cleanDept.toUpperCase() !== 'BRANCH NAME'
                ? `DEPARTMENT OF ${cleanDept.toUpperCase()}`
                : 'DEPARTMENT OF';
        } else {
            formattedDept = 'DEPARTMENT OF';
        }
        prevDepartment.textContent = formattedDept;
        prevUniversity.textContent = universityInput.value.trim() || 'UNIVERSITY NAME';
        prevAddress.textContent = addressInput.value.trim() || '';
    }

    // Attach Input Event Listeners
    const inputs = [
        labNameInput, docTypeInput, degreeBranchInput, semesterInput,
        submittedByLabelInput, studentNameInput, regNoInput, groupInput, sectionInput,
        departmentInput, universityInput, addressInput
    ];

    inputs.forEach(input => {
        input.addEventListener('input', updatePreview);
        input.addEventListener('change', updatePreview);
    });

    // Prevent any focus, caret, or tap reaction on non-editable fields and prefixes
    [docTypeInput, submittedByLabelInput, universityInput, addressInput].forEach(el => {
        if (!el) return;
        el.setAttribute('aria-disabled', 'true');
        el.addEventListener('focus', () => el.blur());
        el.addEventListener('mousedown', (e) => e.preventDefault());
        el.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    });

    document.querySelectorAll('.input-prefix').forEach(prefix => {
        prefix.addEventListener('mousedown', (e) => e.preventDefault());
        prefix.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    });

    // Smart sync: when user enters/changes Branch (e.g. B.TECH COMPUTER SCIENCE & ENGINEERING),
    // automatically sync the Department field if the user hasn't manually overridden it.
    let departmentEditedManually = false;
    departmentInput.addEventListener('input', () => {
        departmentEditedManually = true;
    });

    degreeBranchInput.addEventListener('input', () => {
        if (!departmentEditedManually || departmentInput.value.trim() === 'BRANCH NAME' || departmentInput.value.trim() === '') {
            const branchVal = degreeBranchInput.value.trim();
            if (branchVal) {
                const cleanBranch = branchVal.replace(/^(B\.?\s*TECH|M\.?\s*TECH|B\.?\s*SC|M\.?\s*SC|MCA|BCA|PH\.?\s*D)(\s+(IN|OF))?\s*/i, '').trim();
                departmentInput.value = cleanBranch ? cleanBranch.toUpperCase() : '';
            } else {
                departmentInput.value = '';
            }
            updatePreview();
        }
    });

    resetBtn.addEventListener('click', () => {
        labNameInput.value = '';
        degreeBranchInput.value = '';
        semesterInput.value = '';
        studentNameInput.value = '';
        regNoInput.value = '';
        groupInput.value = '';
        sectionInput.value = '';
        departmentInput.value = '';
        departmentEditedManually = false;

        updatePreview();
    });

    // ==========================================================================
    // Zoom Controls & Responsive Auto-Fit
    // ==========================================================================

    function setZoom(scale) {
        currentZoom = Math.min(Math.max(0.2, scale), 2.0);
        const isMobile = window.innerWidth <= 900;

        if (!isMobile && 'zoom' in coverSheet.style) {
            coverSheet.style.zoom = currentZoom;
            coverSheet.style.transform = 'none';
            coverSheet.style.webkitTransform = 'none';
        } else {
            coverSheet.style.zoom = '1';
            coverSheet.style.transformOrigin = 'top left';
            coverSheet.style.transform = `scale(${currentZoom})`;
            coverSheet.style.webkitTransform = `scale(${currentZoom})`;
        }
        if (sheetWrapper) {
            sheetWrapper.style.width = `${Math.round(794 * currentZoom)}px`;
            sheetWrapper.style.height = `${Math.round(1123 * currentZoom)}px`;
        }
        if (zoomLevelEl) {
            zoomLevelEl.textContent = `${Math.round(currentZoom * 100)}%`;
        }
    }

    function autoFit() {
        if (!paperViewport || !coverSheet) return;
        const isMobile = window.innerWidth <= 900;
        let vpWidth = paperViewport.clientWidth;
        if (!vpWidth || vpWidth <= 0) {
            vpWidth = window.innerWidth;
        }
        const padding = isMobile ? (window.innerWidth <= 480 ? 16 : 24) : 80;
        const availableWidth = Math.max(220, vpWidth - padding);
        const sheetWidth = 794;
        const autoScale = Math.min(1.0, Math.max(0.2, availableWidth / sheetWidth));
        setZoom(autoScale);
    }

    zoomInBtn.addEventListener('click', () => setZoom(currentZoom + 0.1));
    zoomOutBtn.addEventListener('click', () => setZoom(currentZoom - 0.1));
    zoomFitBtn.addEventListener('click', autoFit);

    // Responsive window resize & orientation re-fit (ignore mobile address-bar height-only resizes)
    let resizeTimeout;
    let lastWindowWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        if (window.innerWidth === lastWindowWidth) return;
        lastWindowWidth = window.innerWidth;
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(autoFit, 100);
    });
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            lastWindowWidth = window.innerWidth;
            autoFit();
        }, 200);
    });

    // Auto fit initial view on load
    setTimeout(autoFit, 150);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(autoFit);
    }

    // ==========================================================================
    // Mobile View Navigation (Smooth Scroll between Form & Preview)
    // ==========================================================================

    const workspace = document.querySelector('.workspace');
    let isProgrammaticScroll = false;
    let programmaticScrollTimer;

    function switchMobileTab(target) {
        clearTimeout(programmaticScrollTimer);
        isProgrammaticScroll = true;
        programmaticScrollTimer = setTimeout(() => {
            isProgrammaticScroll = false;
        }, 550);

        if (target === 'preview') {
            tabFormBtn?.classList.remove('active');
            tabPreviewBtn?.classList.add('active');
            if (window.innerWidth <= 900) {
                if (workspace && previewArea) {
                    const previewTop = previewArea.offsetTop;
                    workspace.scrollTo({ top: previewTop, behavior: 'smooth' });
                } else {
                    previewArea?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        } else {
            tabPreviewBtn?.classList.remove('active');
            tabFormBtn?.classList.add('active');
            if (window.innerWidth <= 900) {
                if (workspace) {
                    workspace.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    sidebar?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        }
    }

    // Scroll-spy to highlight active tab when user scrolls
    if (workspace) {
        workspace.addEventListener('scroll', () => {
            if (window.innerWidth > 900 || isProgrammaticScroll) return;
            const previewTop = previewArea?.offsetTop || 600;
            const atBottom = workspace.scrollTop + workspace.clientHeight >= workspace.scrollHeight - 24;
            if (atBottom || workspace.scrollTop >= previewTop - 150) {
                tabFormBtn?.classList.remove('active');
                tabPreviewBtn?.classList.add('active');
            } else {
                tabPreviewBtn?.classList.remove('active');
                tabFormBtn?.classList.add('active');
            }
        }, { passive: true });
    }

    tabFormBtn?.addEventListener('click', () => switchMobileTab('form'));
    tabPreviewBtn?.addEventListener('click', () => switchMobileTab('preview'));
    mobileBackToFormBtn?.addEventListener('click', () => switchMobileTab('form'));

    // ==========================================================================
    // Export Handlers (PDF, Print) - Pure Seamless In-Memory Export
    // Zero DOM pollution: live page is never touched, no ghost sheet flash
    // ==========================================================================

    function autoClearAfterDownload() {
        // Clear personal & student details
        studentNameInput.value = '';
        regNoInput.value = '';
        groupInput.value = '';
        sectionInput.value = '';

        // Clear local storage data for privacy so details aren't shared
        try {
            localStorage.removeItem('outr_cover_data');
        } catch (e) {
            // Safe fallback for restricted storage environments
        }

        // Refresh preview
        updatePreview();
    }

    async function generateA4Canvas() {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        const isMobile = window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const exportScale = isMobile ? 4.5 : 6.0;

        return await html2canvas(coverSheet, {
            scale: exportScale,
            useCORS: true,
            allowTaint: true,
            logging: false,
            backgroundColor: '#ffffff',
            imageTimeout: 15000,
            width: 794,
            height: 1123,
            windowWidth: 1200,
            windowHeight: 1600,
            scrollX: 0,
            scrollY: 0,
            x: 0,
            y: 0,
            onclone: (clonedDoc) => {
                // Remove all app chrome from cloned sandbox
                const chromeSelectors = ['.app-header', '.mobile-nav-bar', '.sidebar', '.preview-toolbar', 'button'];
                chromeSelectors.forEach(sel => {
                    clonedDoc.querySelectorAll(sel).forEach(el => el.remove());
                });

                if (clonedDoc.body) {
                    clonedDoc.body.style.margin = '0';
                    clonedDoc.body.style.padding = '0';
                    clonedDoc.body.style.background = '#ffffff';
                    clonedDoc.body.style.overflow = 'hidden';
                }

                const clonedWorkspace = clonedDoc.querySelector('.workspace');
                if (clonedWorkspace) {
                    clonedWorkspace.scrollTop = 0;
                    clonedWorkspace.scrollLeft = 0;
                }

                const clonedViewport = clonedDoc.getElementById('paperViewport');
                if (clonedViewport) {
                    clonedViewport.scrollTop = 0;
                    clonedViewport.scrollLeft = 0;
                    clonedViewport.style.zoom = '1';
                    clonedViewport.style.padding = '0';
                    clonedViewport.style.margin = '0';
                    clonedViewport.style.width = '794px';
                    clonedViewport.style.height = '1123px';
                    clonedViewport.style.overflow = 'visible';
                    clonedViewport.style.transform = 'none';
                }

                const clonedWrapper = clonedDoc.getElementById('sheetWrapper');
                if (clonedWrapper) {
                    clonedWrapper.style.zoom = '1';
                    clonedWrapper.style.width = '794px';
                    clonedWrapper.style.height = '1123px';
                    clonedWrapper.style.padding = '0';
                    clonedWrapper.style.margin = '0';
                    clonedWrapper.style.overflow = 'visible';
                    clonedWrapper.style.transform = 'none';
                    clonedWrapper.style.position = 'static';
                }

                const clonedSheet = clonedDoc.getElementById('coverSheet');
                if (clonedSheet) {
                    clonedSheet.style.zoom = '1';
                    clonedSheet.style.position = 'fixed';
                    clonedSheet.style.left = '0';
                    clonedSheet.style.top = '0';
                    clonedSheet.style.transform = 'none';
                    clonedSheet.style.webkitTransform = 'none';
                    clonedSheet.style.boxShadow = 'none';
                    clonedSheet.style.width = '794px';
                    clonedSheet.style.minWidth = '794px';
                    clonedSheet.style.maxWidth = '794px';
                    clonedSheet.style.height = '1123px';
                    clonedSheet.style.minHeight = '1123px';
                    clonedSheet.style.maxHeight = '1123px';
                    clonedSheet.style.padding = '1.4cm';
                    clonedSheet.style.boxSizing = 'border-box';
                    clonedSheet.style.margin = '0';
                    clonedSheet.style.zIndex = '999999';
                    clonedSheet.style.backgroundColor = '#ffffff';
                    clonedSheet.style.opacity = '1';
                    clonedSheet.style.visibility = 'visible';
                    clonedSheet.style.webkitFontSmoothing = 'antialiased';
                    clonedSheet.style.mozOsxFontSmoothing = 'grayscale';
                    clonedSheet.style.textRendering = 'geometricPrecision';
                }

                const clonedLogos = clonedDoc.querySelectorAll('#coverSheet img, .university-logo');
                clonedLogos.forEach(img => {
                    img.style.imageRendering = '-webkit-optimize-contrast';
                    img.style.imageRendering = 'crisp-edges';
                });
            }
        });
    }

    async function loadLogoPngDataUrl(imgEl) {
        if (!imgEl || !imgEl.src) return null;

        try {
            const response = await fetch(imgEl.src, { cache: 'no-cache' });
            if (response.ok) {
                const blob = await response.blob();
                return await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
            }
        } catch {
            // Fall through to full-resolution canvas extraction
        }

        if (imgEl.complete && imgEl.naturalWidth > 0) {
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = imgEl.naturalWidth;
            tempCanvas.height = imgEl.naturalHeight;
            const ctx = tempCanvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(imgEl, 0, 0);
                return tempCanvas.toDataURL('image/png', 1.0);
            }
        }
        return null;
    }

    function extractVisualLines(el, isUppercase) {
        const lines = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        const range = document.createRange();
        const cs = getComputedStyle(el);
        const lineThreshold = Math.max(3, parseFloat(cs.fontSize) * 0.35);

        let textNode;
        while ((textNode = walker.nextNode())) {
            const parentEl = textNode.parentElement;
            if (!parentEl || parentEl.classList.contains('hidden')) continue;
            const rawText = textNode.nodeValue || '';
            if (!rawText.trim()) continue;

            // Ensure a space separates adjacent inline spans (e.g. .info-label and .info-value)
            const needsLeadingSpace = lines.length > 0 && parentEl.classList.contains('info-value');
            let addedSpace = false;

            for (let i = 0; i < rawText.length; i++) {
                range.setStart(textNode, i);
                range.setEnd(textNode, i + 1);
                const rect = range.getBoundingClientRect();
                if (rect.width === 0 && rect.height === 0) continue;

                const ch = isUppercase ? rawText[i].toUpperCase() : rawText[i];
                let targetLine = lines.find(line => Math.abs(line.top - rect.top) <= lineThreshold);
                if (!targetLine) {
                    targetLine = { top: rect.top, bottom: rect.bottom, text: '' };
                    lines.push(targetLine);
                } else {
                    targetLine.top = Math.min(targetLine.top, rect.top);
                    targetLine.bottom = Math.max(targetLine.bottom, rect.bottom);
                }

                if (needsLeadingSpace && !addedSpace) {
                    if (targetLine.text && !targetLine.text.endsWith(' ')) {
                        targetLine.text += ' ';
                    }
                    addedSpace = true;
                }
                targetLine.text += ch;
            }
        }

        return lines
            .sort((a, b) => a.top - b.top)
            .map(line => ({ ...line, text: line.text.replace(/\s+/g, ' ').trim() }))
            .filter(line => line.text.length > 0);
    }

    async function buildVectorPdf() {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        const jsPdfConstructor = (window.jspdf && window.jspdf.jsPDF) ? window.jspdf.jsPDF : window.jsPDF;
        if (!jsPdfConstructor) {
            throw new Error('jsPDF not available');
        }

        const sandbox = document.createElement('div');
        sandbox.style.position = 'fixed';
        sandbox.style.left = '-10000px';
        sandbox.style.top = '0';
        sandbox.style.width = '794px';
        sandbox.style.height = '1123px';
        sandbox.style.opacity = '0';
        sandbox.style.pointerEvents = 'none';
        sandbox.style.zIndex = '-1';

        const clonedSheet = coverSheet.cloneNode(true);
        clonedSheet.style.zoom = '1';
        clonedSheet.style.transform = 'none';
        clonedSheet.style.webkitTransform = 'none';
        clonedSheet.style.position = 'relative';
        clonedSheet.style.left = '0';
        clonedSheet.style.top = '0';
        clonedSheet.style.margin = '0';

        sandbox.appendChild(clonedSheet);
        document.body.appendChild(sandbox);

        try {
            const textIds = [
                'prevLabName',
                'prevDocType',
                'prevDegreeBranch',
                'prevSemester',
                'prevSubmittedByLabel',
                'prevStudentNameRow',
                'prevRegNoRow',
                'prevGroupRow',
                'prevSectionRow',
                'prevDepartment',
                'prevUniversity',
                'prevAddress'
            ];

            const visibleText = textIds
                .map(id => clonedSheet.querySelector(`#${id}`))
                .filter(el => el && !el.classList.contains('hidden'))
                .map(el => el.textContent || '')
                .join(' ');
            if (!/^[\u0000-\u00ff]*$/.test(visibleText)) {
                return null; // Fall back to ultra-high-DPI raster for non-Latin-1 scripts
            }

            const sheetRect = clonedSheet.getBoundingClientRect();
            if (!sheetRect.width || !sheetRect.height) {
                return null;
            }
            const pxToMmX = 210 / sheetRect.width;
            const pxToMmY = 297 / sheetRect.height;

            const pdf = new jsPdfConstructor({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true,
                floatPrecision: 16
            });

            // Crisp white paper base
            pdf.setFillColor(255, 255, 255);
            pdf.rect(0, 0, 210, 297, 'F');

            // 1. Vector borders (exact CSS border-box alignment)
            const borderTargets = [
                clonedSheet.querySelector('#pageBorder'),
                clonedSheet.querySelector('#coverContent')
            ];
            pdf.setDrawColor(0, 0, 0);
            borderTargets.forEach(el => {
                if (!el) return;
                const cs = getComputedStyle(el);
                const borderPx = parseFloat(cs.borderTopWidth) || 0;
                if (borderPx <= 0 || cs.borderTopStyle === 'none') return;

                const r = el.getBoundingClientRect();
                const bwMm = borderPx * pxToMmX;
                const x = (r.left - sheetRect.left) * pxToMmX + bwMm / 2;
                const y = (r.top - sheetRect.top) * pxToMmY + bwMm / 2;
                const w = r.width * pxToMmX - bwMm;
                const h = r.height * pxToMmY - bwMm;
                pdf.setLineWidth(bwMm);
                pdf.rect(x, y, w, h, 'S');
            });

            // 2. Original uncompressed PNG logo embedded directly without resampling
            const logoEl = clonedSheet.querySelector('#prevLogo');
            const liveLogoEl = document.getElementById('prevLogo');
            if (logoEl) {
                const logoDataUrl = await loadLogoPngDataUrl(liveLogoEl || logoEl);
                if (logoDataUrl) {
                    const lr = logoEl.getBoundingClientRect();
                    pdf.addImage(
                        logoDataUrl,
                        'PNG',
                        (lr.left - sheetRect.left) * pxToMmX,
                        (lr.top - sheetRect.top) * pxToMmY,
                        lr.width * pxToMmX,
                        lr.height * pxToMmY,
                        undefined,
                        'NONE'
                    );
                }
            }

            // 3. Infinite-resolution vector text matching DOM line positions
            pdf.setTextColor(0, 0, 0);
            textIds.forEach(id => {
                const el = clonedSheet.querySelector(`#${id}`);
                if (!el || el.classList.contains('hidden')) return;

                const cs = getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden') return;

                const elRect = el.getBoundingClientRect();
                if (elRect.width === 0 || elRect.height === 0) return;

                const fontSizePx = parseFloat(cs.fontSize) || 18;
                const fontSizePt = fontSizePx * 0.75;
                const weightNum = parseInt(cs.fontWeight, 10);
                const isBold = cs.fontWeight === 'bold' || (!Number.isNaN(weightNum) && weightNum >= 600);
                const isUppercase = cs.textTransform === 'uppercase';

                const lines = extractVisualLines(el, isUppercase);
                if (!lines.length) return;

                const centerXMm = ((elRect.left - sheetRect.left) + elRect.width / 2) * pxToMmX;
                pdf.setFont('times', isBold ? 'bold' : 'normal');
                pdf.setFontSize(fontSizePt);

                lines.forEach(line => {
                    const topYMm = (line.top - sheetRect.top) * pxToMmY;
                    pdf.text(line.text, centerXMm, topYMm, {
                        align: 'center',
                        baseline: 'top'
                    });
                });
            });

            return pdf;
        } finally {
            sandbox.remove();
        }
    }

    function getSafeFileName() {
        const raw = labNameInput.value.trim() || 'Lab';
        const sanitized = raw.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').slice(0, 50);
        return (sanitized || 'Lab') + '_Cover_Page';
    }

    downloadPdfBtn.addEventListener('click', async () => {
        downloadPdfBtn.blur();
        downloadPdfBtn.disabled = true;
        const originalPdfHtml = downloadPdfBtn.innerHTML;
        downloadPdfBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Downloading...</span>';

        await new Promise(resolve => setTimeout(resolve, 30));

        const baseFileName = getSafeFileName();

        try {
            let pdf = null;
            try {
                pdf = await buildVectorPdf();
            } catch (vectorErr) {
                console.warn('Vector PDF fallback to high-DPI canvas:', vectorErr);
            }

            if (!pdf) {
                const canvas = await generateA4Canvas();
                const imgData = canvas.toDataURL('image/png', 1.0);
                const jsPdfConstructor = (window.jspdf && window.jspdf.jsPDF) ? window.jspdf.jsPDF : window.jsPDF;
                pdf = new jsPdfConstructor({
                    orientation: 'portrait',
                    unit: 'mm',
                    format: 'a4',
                    compress: true,
                    floatPrecision: 16
                });
                pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'NONE');
            }

            pdf.save(`${baseFileName}.pdf`);
            setTimeout(autoClearAfterDownload, 300);
        } catch (err) {
            console.error('PDF export failed:', err);
        } finally {
            downloadPdfBtn.disabled = false;
            downloadPdfBtn.innerHTML = originalPdfHtml;
        }
    });

    printBtn.addEventListener('click', () => {
        window.print();
    });

    // Always clear storage so every visitor starts completely fresh without previous changes
    try {
        localStorage.removeItem('outr_cover_data');
    } catch (e) {
        // Safe fallback for restricted storage environments
    }

    // ==========================================================================
    // Mobile Theme-Color Synchronization
    // Syncs mobile browser address bar color with the 24s 4-color CSS gradient
    // ==========================================================================
    const THEME_COLORS = ['#0b164f', '#3b0764', '#032742', '#2d0536'];
    let themeIdx = 0;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        setInterval(() => {
            themeIdx = (themeIdx + 1) % THEME_COLORS.length;
            metaTheme.setAttribute('content', THEME_COLORS[themeIdx]);
        }, 6000);
    }

    // Initialize fresh preview
    updatePreview();
});

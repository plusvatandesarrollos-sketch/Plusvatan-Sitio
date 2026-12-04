// --- CONSTANTE GLOBAL DE WHATSAPP ---
//const WHATSAPP_NUMBER = "529996049502";
const WHATSAPP_NUMBER = "529852444047";

function buildUnitWhatsAppUrl(developmentTitle, unitTitle, actionType) {
    const actionText = actionType === 'visit'
        ? `Hola, me gustaría agendar una visita para "${unitTitle}" del desarrollo "${developmentTitle}".`
        : `Hola, me gustaría solicitar una cotización para "${unitTitle}" del desarrollo "${developmentTitle}".`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(actionText)}`;
}

// --- HACER DINÁMICOS TODOS LOS ELEMENTOS DE WHATSAPP ---
function initDynamicWhatsApp() {
    const formattedPhone = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5, 8)} ${WHATSAPP_NUMBER.slice(8)}`;
    
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    whatsappLinks.forEach(link => {
        try {
            const urlObj = new URL(link.href);
            if (urlObj.hostname.includes('wa.me')) {
                urlObj.pathname = '/' + WHATSAPP_NUMBER;
            }
            link.href = urlObj.toString();
        } catch (e) {
            if (link.href.includes('wa.me/')) {
                const parts = link.href.split('?');
                link.href = `https://wa.me/${WHATSAPP_NUMBER}${parts[1] ? '?' + parts[1] : ''}`;
            }
        }
    });

    const phoneDisplays = document.querySelectorAll('.whatsapp-display-number');
    phoneDisplays.forEach(el => {
        el.textContent = formattedPhone;
    });
}

// --- CARGA DE LA API OFICIAL DE YOUTUBE ---
let ytScriptLoaded = false;
function loadYouTubeAPI() {
    if (ytScriptLoaded || window.YT) return;
    ytScriptLoaded = true;
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Globales para el manejo de reproductores mediante API oficial
let activeSliderPlayer = null;
let activeLotsPlayers = {};
let activeApartmentsPlayers = {};
let activeHomesPlayers = {};

// --- NAVEGACIÓN Y MENÚ MÓVIL ---
document.addEventListener('DOMContentLoaded', () => {
    loadYouTubeAPI();
    initDynamicWhatsApp();

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburgerBtn && mobileMenu && menuIcon) {
        hamburgerBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                menuIcon.textContent = 'close';
            } else {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            });
        });
    }

    if (document.getElementById('properties-grid')) {
        initCatalogView();
    }
    if (document.getElementById('detail-container')) {
        initDetailView();
    }
    if (document.getElementById('property-detail-container')) {
        initPropertyDetailView();
    }
    if (typeof promotions !== 'undefined' && document.getElementById('promoCarouselContainer')) {
        initPromotionsWidget();
    }
    if (document.getElementById('promo-detail-container')) {
        initPromoDetailView();
    }
    initContactForm();
});

// --- LÓGICA DEL WIDGET DE PROMOCIONES (index.html) ---
let currentPromoSlideIndex = 0;
let promoTimerInterval = null;
let promoAutoSlideTimer = null;

function initPromotionsWidget() {
    renderPromotionsWidget();
    startAllPromosCountdowns();
    startAutoSlide();
}

function startAutoSlide() {
    if (promoAutoSlideTimer) clearInterval(promoAutoSlideTimer);
    promoAutoSlideTimer = setInterval(() => {
        nextPromoSlide();
    }, 4500);
}

function resetAutoSlide() {
    startAutoSlide();
}

function renderPromotionsWidget() {
    const carouselTrack = document.getElementById('promoCarouselTrack');
    if (!carouselTrack) return;

    const nowTime = new Date().getTime();
    const activePromos = promotions.filter(promo => {
        const targetTime = new Date(promo.targetDate).getTime();
        return targetTime > nowTime;
    });

    if (activePromos.length === 0) {
        const parentContainer = document.getElementById('promociones');
        if (parentContainer) parentContainer.style.display = 'none';
        return;
    }

    carouselTrack.innerHTML = activePromos.map(promo => `
        <div class="w-full md:w-1/3 flex-shrink-0 px-2 box-border">
            <div class="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between h-full shadow-lg relative">
                <div class="flex flex-col h-full">
                    <div class="px-4 pt-3 pb-2 text-center">
                        <span class="inline-flex items-center gap-1.5 text-slate-700 text-xs font-extrabold px-3.5 py-1 bg-amber-50 border border-amber-200 rounded-full shadow-2xs">
                            <span class="material-symbols-outlined text-sm text-amber-600">calendar_month</span> ${promo.validity}
                        </span>
                    </div>
                    <a href="promocion.html?id=${promo.id}" class="w-full block focus:outline-none group cursor-pointer flex-1">
                        <div class="w-full h-96 sm:h-[420px] bg-slate-50 overflow-hidden flex justify-center transition-transform duration-300 group-hover:scale-[1.01]">
                            <img src="${promo.image}" alt="${promo.title}" class="w-full h-full object-cover">
                        </div>
                    </a>
                    <div class="animated-gradient-timer p-3 rounded-none shadow-lg text-center w-full mt-auto">
                        <span class="text-xs font-extrabold text-white uppercase tracking-widest block mb-1.5 flex items-center justify-center gap-1.5 drop-shadow-[0_0_4px_rgba(0,0,0,0.8)]">
                            <span class="material-symbols-outlined text-base animate-pulse text-amber-300">timer</span> La promoción finaliza en:
                        </span>
                        <div class="grid grid-cols-4 gap-2 text-center promo-timer" data-target="${promo.targetDate}">
                            <div class="bg-emerald-950/80 border border-emerald-400 p-1.5 rounded-lg shadow-[0_0_12px_rgba(74,222,128,0.8)]">
                                <span class="p-days text-xs sm:text-sm font-black text-white block">00</span>
                                <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Días</span>
                            </div>
                            <div class="bg-emerald-950/80 border border-emerald-400 p-1.5 rounded-lg shadow-[0_0_12px_rgba(74,222,128,0.8)]">
                                <span class="p-hours text-xs sm:text-sm font-black text-white block">00</span>
                                <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Horas</span>
                            </div>
                            <div class="bg-emerald-950/80 border border-emerald-400 p-1.5 rounded-lg shadow-[0_0_12px_rgba(74,222,128,0.8)]">
                                <span class="p-mins text-xs sm:text-sm font-black text-white block">00</span>
                                <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Mins</span>
                            </div>
                            <div class="bg-emerald-950/80 border border-amber-300 p-1.5 rounded-lg shadow-[0_0_15px_rgba(252,211,77,0.95)]">
                                <span class="p-secs text-xs sm:text-sm font-black text-amber-300 block">00</span>
                                <span class="text-[7px] sm:text-[8px] font-bold text-amber-200 uppercase">Segs</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    updatePromoCarouselDots(activePromos.length);
    currentPromoSlideIndex = 0;
    updatePromoCarouselPosition();
    startAllPromosCountdowns();
}

function updatePromoCarouselDots(count) {
    const dotsContainer = document.getElementById('promoCarouselDots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.className = `w-2.5 h-2.5 rounded-full transition ${i === 0 ? 'bg-brand-primary w-6' : 'bg-slate-300'}`;
        dot.onclick = () => {
            goToPromoSlide(i);
            resetAutoSlide();
        };
        dotsContainer.appendChild(dot);
    }
}

function updatePromoCarouselPosition() {
    const track = document.getElementById('promoCarouselTrack');
    if (!track) return;
    const nowTime = new Date().getTime();
    const activePromosCount = promotions.filter(p => new Date(p.targetDate).getTime() > nowTime).length;
    const isPc = window.innerWidth >= 768;
    const visibleCards = isPc ? 3 : 1;
    const maxIndex = Math.max(0, activePromosCount - visibleCards);

    if (currentPromoSlideIndex > maxIndex) {
        currentPromoSlideIndex = maxIndex;
    }

    const percentage = currentPromoSlideIndex * (100 / visibleCards);
    track.style.transform = `translateX(-${percentage}%)`;
    
    const dotsContainer = document.getElementById('promoCarouselDots');
    if (dotsContainer && dotsContainer.children.length > 0) {
        const dots = dotsContainer.children;
        Array.from(dots).forEach((dot, index) => {
            if (index === currentPromoSlideIndex) {
                dot.className = 'w-6 h-2.5 rounded-full bg-brand-primary transition';
            } else {
                dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 transition';
            }
        });
    }
}

function nextPromoSlide() {
    const nowTime = new Date().getTime();
    const activePromosCount = promotions.filter(p => new Date(p.targetDate).getTime() > nowTime).length;
    const isPc = window.innerWidth >= 768;
    const visibleCards = isPc ? 3 : 1;
    const maxIndex = activePromosCount - visibleCards;
    
    currentPromoSlideIndex++;
    if (currentPromoSlideIndex > maxIndex) {
        currentPromoSlideIndex = 0;
    }
    updatePromoCarouselPosition();
}

function prevPromoSlide() {
    const nowTime = new Date().getTime();
    const activePromosCount = promotions.filter(p => new Date(p.targetDate).getTime() > nowTime).length;
    const isPc = window.innerWidth >= 768;
    const visibleCards = isPc ? 3 : 1;
    const maxIndex = activePromosCount - visibleCards;
    
    currentPromoSlideIndex--;
    if (currentPromoSlideIndex < 0) {
        currentPromoSlideIndex = maxIndex;
    }
    updatePromoCarouselPosition();
    resetAutoSlide();
}

function goToPromoSlide(index) {
    currentPromoSlideIndex = index;
    updatePromoCarouselPosition();
}

window.addEventListener('resize', () => {
    updatePromoCarouselPosition();
});

// --- LÓGICA DE LA VISTA DETALLADA DE PROMOCIONES (promocion.html) ---
function initPromoDetailView() {
    const container = document.getElementById('promo-detail-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    const promo = promotions.find(p => p.id === idParam);
    const nowTime = new Date().getTime();

    if (!promo || new Date(promo.targetDate).getTime() <= nowTime) {
        container.innerHTML = `
            <div class="text-center py-16 bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
                <span class="material-symbols-outlined text-6xl text-slate-300 mb-4">error</span>
                <h2 class="text-2xl font-bold text-slate-800 mb-2">Promoción no encontrada</h2>
                <p class="text-slate-500 mb-6">La promoción que estás buscando no existe o ha expirado.</p>
                <a href="index.html#promociones" class="px-6 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-accent transition-colors">
                    Ir a Promociones
                </a>
            </div>
        `;
        return;
    }

    document.title = `${promo.title} - Plusvatan`;

    const pageUrl = window.location.href;
    const pageUrlEncoded = encodeURIComponent(pageUrl);
    const shareText = encodeURIComponent(`Mira esta increíble promoción de Plusvatan: ${promo.title}! ${promo.subtitle}`);
    
    const sheetWhatsappEl = document.getElementById('sheet-share-whatsapp');
    const sheetFacebookEl = document.getElementById('sheet-share-facebook');
    const sheetTwitterEl = document.getElementById('sheet-share-twitter');
    const sheetLinkedinEl = document.getElementById('sheet-share-linkedin');
    const shareUrlInput = document.getElementById('shareUrlInput');

    if (sheetWhatsappEl) sheetWhatsappEl.href = `https://api.whatsapp.com/send?text=${shareText}%20${pageUrlEncoded}`;
    if (sheetFacebookEl) sheetFacebookEl.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrlEncoded}`;
    if (sheetTwitterEl) sheetTwitterEl.href = `https://twitter.com/intent/tweet?text=${shareText}&url=${pageUrlEncoded}`;
    if (sheetLinkedinEl) sheetLinkedinEl.href = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrlEncoded}`;
    if (shareUrlInput) shareUrlInput.value = pageUrl;

    const whatsappMsg = encodeURIComponent(`Hola, me interesa obtener más información sobre la promoción: "${promo.title}" (${promo.categoryName}).`);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`;

    container.innerHTML = `
        <div class="bg-white overflow-hidden p-1">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                <div class="flex flex-col gap-3 justify-between">
                    <div class="bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden shadow-sm w-full h-[460px] sm:h-[540px]">
                        <img src="${promo.image}" alt="${promo.title}" class="w-full h-full object-cover">
                    </div>
                    <div class="flex items-center justify-between gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-200/90 shadow-2xs">
                        <a href="index.html#promociones" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-dark hover:text-brand-primary transition-colors">
                            <span class="material-symbols-outlined text-lg">arrow_back</span>
                            <span>Ir a promociones</span>
                        </a>
                        <button onclick="openShareModal()" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-white hover:bg-brand-primary text-slate-700 hover:text-white px-3.5 py-1.5 rounded-xl transition border border-slate-200 shadow-2xs group">
                            <span class="material-symbols-outlined text-lg text-brand-primary group-hover:text-white transition-colors">share</span>
                            <span>Compartir</span>
                        </button>
                    </div>
                </div>

                <div class="flex flex-col justify-between h-full">
                    <div>
                        <div class="flex items-center gap-2 mb-2">
                            <span class="px-3 py-1 rounded-full text-xs font-bold bg-brand-light text-brand-primary border border-brand-primary/20">${promo.categoryName}</span>
                            <span class="text-xs text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">Vigencia: ${promo.validity}</span>
                        </div>
                        <h1 class="text-xl sm:text-2xl font-extrabold text-brand-darkest mb-1">${promo.title}</h1>
                        <p class="text-slate-600 text-xs sm:text-sm mb-3">${promo.subtitle}</p>
                        
                        <div class="animated-gradient-timer p-2.5 rounded-xl text-center mb-3 shadow-md">
                            <span class="text-[10px] font-extrabold text-white uppercase tracking-widest block mb-1 flex items-center justify-center gap-1.5 drop-shadow-[0_0_4px_rgba(0,0,0,0.8)]">
                                <span class="material-symbols-outlined text-sm animate-pulse text-amber-300">timer</span> Tiempo Limitado:
                            </span>
                            <div class="grid grid-cols-4 gap-1.5 text-center promo-timer" data-target="${promo.targetDate}">
                                <div class="bg-emerald-950/80 border border-emerald-400 p-1 rounded-lg shadow-[0_0_10px_rgba(74,222,128,0.7)]">
                                    <span class="p-days text-xs font-black text-white block">00</span>
                                    <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Días</span>
                                </div>
                                <div class="bg-emerald-950/80 border border-emerald-400 p-1 rounded-lg shadow-[0_0_10px_rgba(74,222,128,0.7)]">
                                    <span class="p-hours text-xs font-black text-white block">00</span>
                                    <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Hrs</span>
                                </div>
                                <div class="bg-emerald-950/80 border border-emerald-400 p-1 rounded-lg shadow-[0_0_10px_rgba(74,222,128,0.7)]">
                                    <span class="p-mins text-xs font-black text-white block">00</span>
                                    <span class="text-[7px] sm:text-[8px] font-bold text-emerald-300 uppercase">Min</span>
                                </div>
                                <div class="bg-emerald-950/80 border border-amber-300 p-1 rounded-lg shadow-[0_0_12px_rgba(252,211,77,0.9)]">
                                    <span class="p-secs text-xs font-black text-amber-300 block">00</span>
                                    <span class="text-[7px] sm:text-[8px] font-bold text-amber-200 uppercase">Seg</span>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-1.5 mb-3">
                            ${promo.highlights.map(h => `
                                <div class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                                    <span class="material-symbols-outlined text-brand-primary text-base shrink-0">check_circle</span>
                                    <span>${h}</span>
                                </div>
                            `).join('')}
                        </div>

                        <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs text-slate-600 mb-3">
                            <p class="font-bold text-brand-primary mb-0.5 flex items-center gap-1"><span class="material-symbols-outlined text-sm">verified</span> Términos y Condiciones:</p>
                            <p class="leading-relaxed text-slate-500">${promo.terms}</p>
                        </div>
                    </div>

                    <div>
                        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-6 bg-brand-primary hover:bg-brand-dark text-white font-bold rounded-2xl text-center flex items-center justify-center gap-3 transition-colors shadow-lg text-sm sm:text-base">
                            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                            <span>Solicitar promoción</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;

    startAllPromosCountdowns();
}

function openShareModal() {
    const modal = document.getElementById('shareSheetModal');
    const overlay = document.getElementById('shareSheetOverlay');
    const panel = document.getElementById('shareSheetPanel');
    if (!modal || !overlay || !panel) return;

    modal.classList.remove('hidden');
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        panel.classList.remove('translate-y-full');
    }, 10);
}

function closeShareModal() {
    const modal = document.getElementById('shareSheetModal');
    const overlay = document.getElementById('shareSheetOverlay');
    const panel = document.getElementById('shareSheetPanel');
    if (!modal || !overlay || !panel) return;

    overlay.classList.add('opacity-0');
    panel.classList.add('translate-y-full');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function copyShareLink() {
    const input = document.getElementById('shareUrlInput');
    const url = input ? input.value : window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        closeShareModal();
    });
}

function startAllPromosCountdowns() {
    if (promoTimerInterval) clearInterval(promoTimerInterval);

    function updateTimers() {
        const timers = document.querySelectorAll('.promo-timer');
        timers.forEach(timerEl => {
            const targetDateStr = timerEl.getAttribute('data-target') || '2026-10-31T23:59:59';
            const targetDate = new Date(targetDateStr).getTime();
            const now = new Date().getTime();
            const difference = targetDate - now;

            const dSpan = timerEl.querySelector('.p-days');
            const hSpan = timerEl.querySelector('.p-hours');
            const mSpan = timerEl.querySelector('.p-mins');
            const sSpan = timerEl.querySelector('.p-secs');

            if (difference <= 0) {
                if (dSpan) dSpan.textContent = '00';
                if (hSpan) hSpan.textContent = '00';
                if (mSpan) mSpan.textContent = '00';
                if (sSpan) sSpan.textContent = '00';
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            if (dSpan) dSpan.textContent = String(days).padStart(2, '0');
            if (hSpan) hSpan.textContent = String(hours).padStart(2, '0');
            if (mSpan) mSpan.textContent = String(minutes).padStart(2, '0');
            if (sSpan) sSpan.textContent = String(seconds).padStart(2, '0');
        });
    }

    updateTimers();
    promoTimerInterval = setInterval(updateTimers, 1000);
}

// --- LÓGICA DEL CATÁLOGO (index.html) ---
let currentPage = parseInt(sessionStorage.getItem('propertiesCurrentPage')) || 1;
const itemsPerPage = 18;
let activeCategory = sessionStorage.getItem('propertiesCategory') || 'all';
let activeLocation = sessionStorage.getItem('propertiesLocation') || 'all';
let activePayment = sessionStorage.getItem('propertiesPayment') || 'all';

function scrollToDesarrollos() {
    const desarrollosSection = document.getElementById('desarrollos');
    if (desarrollosSection) {
        desarrollosSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function getFilteredProperties() {
    return developments.filter(item => {
        const matchesCategory = activeCategory === 'all' || (() => {
            if (Array.isArray(item.category)) {
                return item.category.some(cat => 
                    cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(activeCategory.toLowerCase())
                );
            } else if (typeof item.category === 'string') {
                return item.category.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(activeCategory.toLowerCase());
            }
            return false;
        })();

        const matchLocation = activeLocation === 'all' || (item.location && item.location.toLowerCase().includes(activeLocation.toLowerCase()));
        const matchPayment = activePayment === 'all' || (item.payments && item.payments.includes(activePayment));

        return matchesCategory && matchLocation && matchPayment;
    });
}

function getCardImage(mediaArray) {
    const firstImage = mediaArray.find(item => item.type === 'image');
    if (firstImage) return firstImage.url;
    return 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop';
}

function renderProperties() {
    const propertiesGrid = document.getElementById('properties-grid');
    const paginationControls = document.getElementById('pagination-controls');
    if (!propertiesGrid) return;

    sessionStorage.setItem('propertiesCurrentPage', currentPage);
    sessionStorage.setItem('propertiesCategory', activeCategory);
    sessionStorage.setItem('propertiesLocation', activeLocation);
    sessionStorage.setItem('propertiesPayment', activePayment);

    propertiesGrid.innerHTML = '';
    const filteredData = getFilteredProperties();

    if (filteredData.length === 0) {
        propertiesGrid.innerHTML = `
            <div class="col-span-full text-center py-12 text-slate-500">
                <span class="material-symbols-outlined text-4xl mb-2">search_off</span>
                <p>No se encontraron desarrollos con los filtros seleccionados.</p>
            </div>
        `;
        if (paginationControls) paginationControls.innerHTML = '';
        return;
    }

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (currentPage > totalPages) currentPage = 1;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

    paginatedItems.forEach(prop => {
        const card = document.createElement('div');
        card.className = 'property-card bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg flex flex-col justify-between';
        
        const acceptsInfonavit = prop.payments.includes('Infonavit');
        const coverUrl = getCardImage(prop.media);

        card.innerHTML = `
            <a href="desarrollo.html?id=${prop.id}" class="relative w-full aspect-square overflow-hidden block group focus:outline-none">
                <img src="${coverUrl}" alt="${prop.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40"></div>
                
                <div class="absolute top-4 left-4 flex flex-col gap-1.5 items-start z-10">
                    <span class="bg-brand-darkest/90 backdrop-blur-md text-brand-accent text-xs font-bold px-3.5 py-1.5 rounded-full border border-brand-accent/30 shadow-lg">
                        ${prop.badge}
                    </span>
                    ${acceptsInfonavit ? `
                        <span class="bg-red-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-red-500/30">
                            <span class="material-symbols-outlined text-sm">verified</span> Acepta Infonavit
                        </span>
                    ` : ''}
                </div>

                <div class="absolute inset-0 p-6 flex flex-col justify-between z-10">
                    <div></div>
                    <div class="flex flex-col items-center text-center mt-auto">
                        <span class="bg-brand-dark/90 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full mb-3 border border-brand-accent/40 shadow-lg">
                            ${Array.isArray(prop.categoryLabel) ? prop.categoryLabel.join(", ") : prop.categoryLabel}
                        </span>
                        <h3 class="text-2xl font-extrabold text-white mb-2 drop-shadow-md">${prop.title}</h3>
                        <div class="flex items-center justify-center text-white/90 text-xs mb-5 gap-1 drop-shadow">
                            <span class="material-symbols-outlined text-red-500 text-lg">location_on</span>
                            <span class="font-medium">${prop.location}</span>
                        </div>
                        <div class="w-full grid grid-cols-2 items-center text-xs bg-white/15 backdrop-blur-md py-3 px-4 rounded-2xl border border-white/25 text-white shadow-xl">
                            <div class="flex items-center justify-center gap-1.5 pr-3 border-r border-white/20">
                                <span class="material-symbols-outlined text-slate-300 text-base">square_foot</span>
                                <span class="font-medium">${prop.size}</span>
                            </div>
                            <div class="text-white font-extrabold text-xs sm:text-sm pl-3 text-center">
                                <span class="text-slate-300 font-normal text-[11px]">desde</span> ${prop.price}
                            </div>
                        </div>
                    </div>
                </div>
            </a>
        `;
        propertiesGrid.appendChild(card);
    });

    renderPaginationControls(totalPages);
}

function renderPaginationControls(totalPages) {
    const paginationControls = document.getElementById('pagination-controls');
    if (!paginationControls) return;
    paginationControls.innerHTML = '';
    if (totalPages <= 1) return;

    const prevBtn = document.createElement('button');
    prevBtn.className = `p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`;
    prevBtn.innerHTML = `<span class="material-symbols-outlined text-sm">chevron_left</span>`;
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderProperties();
            scrollToDesarrollos();
        }
    };
    paginationControls.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${i === currentPage ? 'bg-brand-primary text-white shadow-md' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => {
            currentPage = i;
            renderProperties();
            scrollToDesarrollos();
        };
        paginationControls.appendChild(pageBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = `p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`;
    nextBtn.innerHTML = `<span class="material-symbols-outlined text-sm">chevron_right</span>`;
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderProperties();
            scrollToDesarrollos();
        }
    };
    paginationControls.appendChild(nextBtn);
}

function initCatalogView() {
    const locationSelect = document.getElementById('location-select');
    const paymentSelect = document.getElementById('payment-select');
    const catalogTypeSelect = document.getElementById('catalog-type-select');

    function updateLocationOptions() {
        if (!locationSelect || typeof developments === 'undefined') return;
        const filteredByCategory = developments.filter(item => {
            if (activeCategory === 'all') return true;
            if (Array.isArray(item.category)) {
                return item.category.some(cat => 
                    cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(activeCategory.toLowerCase())
                );
            } else if (typeof item.category === 'string') {
                return item.category.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(activeCategory.toLowerCase());
            }
            return false;
        });

        const uniqueLocations = [...new Set(filteredByCategory.map(item => item.location.trim()))].sort((a, b) => 
            a.localeCompare(b, 'es', { sensitivity: 'accent' })
        );

        const currentSelectedLoc = locationSelect.value;
        locationSelect.innerHTML = `<option value="all">Todas</option>` + 
            uniqueLocations.map(loc => `<option value="${loc}">${loc}</option>`).join('');

        if (uniqueLocations.includes(currentSelectedLoc)) {
            locationSelect.value = currentSelectedLoc;
            activeLocation = currentSelectedLoc;
        } else {
            locationSelect.value = 'all';
            activeLocation = 'all';
        }
    }

    if (locationSelect) locationSelect.value = activeLocation;
    if (paymentSelect) paymentSelect.value = activePayment;
    if (catalogTypeSelect) catalogTypeSelect.value = activeCategory;

    updateLocationOptions();

    if (catalogTypeSelect) {
        catalogTypeSelect.addEventListener('change', (e) => {
            activeCategory = e.target.value;
            currentPage = 1;
            updateLocationOptions();
            renderProperties();
        });
    }

    if (locationSelect) {
        locationSelect.addEventListener('change', (e) => {
            activeLocation = e.target.value;
            currentPage = 1;
            renderProperties();
        });
    }

    if (paymentSelect) {
        paymentSelect.addEventListener('change', (e) => {
            activePayment = e.target.value;
            currentPage = 1;
            renderProperties();
        });
    }

    renderProperties();
}

// --- VISOR DE PLANOS PANTALLA COMPLETA CON ZOOM (MÓVIL Y PC) ---
let bpScale = 1;
let bpTranslateX = 0;
let bpTranslateY = 0;
let bpIsDragging = false;
let bpStartX = 0;
let bpStartY = 0;
let bpInitialPinchDistance = 0;
let bpInitialScale = 1;

function ensureBlueprintModalExists() {
    if (document.getElementById('blueprintModal')) return;

    const modalHTML = `
        <div id="blueprintModal" class="fixed inset-0 z-[9999] bg-black/95 hidden flex flex-col select-none touch-none">
            <div class="flex items-center justify-between px-4 py-3 bg-black/60 backdrop-blur-md border-b border-white/10 z-20">
                <span id="blueprintModalTitle" class="text-white font-bold text-sm sm:text-base truncate pr-4">Plano</span>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" onclick="zoomBlueprint(-0.5)" aria-label="Alejar" class="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition">
                        <span class="material-symbols-outlined text-xl">remove</span>
                    </button>
                    <button type="button" onclick="resetBlueprintZoom()" id="blueprintZoomPercent" aria-label="Restablecer zoom" class="min-w-[3.5rem] px-3 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center transition tabular-nums">
                        100%
                    </button>
                    <button type="button" onclick="zoomBlueprint(0.5)" aria-label="Acercar" class="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition">
                        <span class="material-symbols-outlined text-xl">add</span>
                    </button>
                    <button type="button" onclick="closeBlueprintModal()" aria-label="Cerrar plano" class="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition ml-1">
                        <span class="material-symbols-outlined text-xl">close</span>
                    </button>
                </div>
            </div>
            <div id="blueprintViewport" class="flex-1 w-full h-full overflow-hidden flex items-center justify-center relative cursor-grab active:cursor-grabbing">
                <img id="blueprintModalImg" src="" alt="Plano detallado" class="max-w-[95vw] max-h-[85vh] object-contain transition-transform duration-75 ease-out will-change-transform pointer-events-none">
            </div>
            <div class="text-center py-2 text-white/60 text-[11px] bg-black/60 pointer-events-none">
                <span class="md:hidden">Pellizca con 2 dedos para hacer zoom - Arrastra para mover</span>
                <span class="hidden md:inline">Usa la rueda del ratón o doble clic para hacer zoom - Arrastra para mover</span>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const viewport = document.getElementById('blueprintViewport');

    // Zoom con rueda del mouse en PC
    viewport.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.35 : -0.35;
        zoomBlueprint(delta);
    }, { passive: false });

    // Doble clic en PC para alternar zoom
    viewport.addEventListener('dblclick', (e) => {
        e.preventDefault();
        if (bpScale > 1) {
            resetBlueprintZoom();
        } else {
            bpScale = 2.5;
            updateBlueprintTransform();
        }
    });

    // Arrastre con mouse en PC
    viewport.addEventListener('mousedown', (e) => {
        if (bpScale <= 1) return;
        bpIsDragging = true;
        bpStartX = e.clientX - bpTranslateX;
        bpStartY = e.clientY - bpTranslateY;
    });

    window.addEventListener('mousemove', (e) => {
        if (!bpIsDragging) return;
        bpTranslateX = e.clientX - bpStartX;
        bpTranslateY = e.clientY - bpStartY;
        updateBlueprintTransform();
    });

    window.addEventListener('mouseup', () => {
        bpIsDragging = false;
    });

    // Soporte táctil en móvil: 1 dedo para arrastrar, 2 dedos para pellizcar (pinch-to-zoom)
    viewport.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
            bpIsDragging = false;
            bpInitialPinchDistance = getTouchDistance(e.touches);
            bpInitialScale = bpScale;
        } else if (e.touches.length === 1 && bpScale > 1) {
            bpIsDragging = true;
            bpStartX = e.touches[0].clientX - bpTranslateX;
            bpStartY = e.touches[0].clientY - bpTranslateY;
        }
    }, { passive: false });

    viewport.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
            e.preventDefault();
            const currentDistance = getTouchDistance(e.touches);
            if (bpInitialPinchDistance > 0) {
                const scaleFactor = currentDistance / bpInitialPinchDistance;
                bpScale = Math.min(Math.max(1, bpInitialScale * scaleFactor), 5);
                if (bpScale === 1) {
                    bpTranslateX = 0;
                    bpTranslateY = 0;
                }
                updateBlueprintTransform();
            }
        } else if (e.touches.length === 1 && bpIsDragging && bpScale > 1) {
            e.preventDefault();
            bpTranslateX = e.touches[0].clientX - bpStartX;
            bpTranslateY = e.touches[0].clientY - bpStartY;
            updateBlueprintTransform();
        }
    }, { passive: false });

    viewport.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) {
            bpInitialPinchDistance = 0;
        }
        if (e.touches.length === 0) {
            bpIsDragging = false;
        }
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('blueprintModal');
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeBlueprintModal();
        }
    });
}

function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
}

function updateZoomLabel() {
    const percentEl = document.getElementById('blueprintZoomPercent');
    if (percentEl) {
        percentEl.textContent = `${Math.round(bpScale * 100)}%`;
    }
}

function updateBlueprintTransform() {
    const img = document.getElementById('blueprintModalImg');
    if (img) {
        img.style.transform = `translate(${bpTranslateX}px, ${bpTranslateY}px) scale(${bpScale})`;
    }
    updateZoomLabel();
}

function zoomBlueprint(delta) {
    bpScale = Math.min(Math.max(1, bpScale + delta), 5);
    if (bpScale === 1) {
        bpTranslateX = 0;
        bpTranslateY = 0;
    }
    updateBlueprintTransform();
}

function resetBlueprintZoom() {
    bpScale = 1;
    bpTranslateX = 0;
    bpTranslateY = 0;
    updateBlueprintTransform();
}

function openBlueprintModal(imageUrl, title = 'Plano') {
    ensureBlueprintModalExists();
    const modal = document.getElementById('blueprintModal');
    const img = document.getElementById('blueprintModalImg');
    const titleEl = document.getElementById('blueprintModalTitle');

    if (!modal || !img) return;

    img.src = imageUrl;
    if (titleEl) titleEl.textContent = title;
    resetBlueprintZoom();

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeBlueprintModal() {
    const modal = document.getElementById('blueprintModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// --- LÓGICA DE LA VISTA DETALLADA DE DESARROLLOS (desarrollo.html) ---
let currentSlideIndex = 0;
let currentPropertyMedia = [];

function pauseAllOtherPlayers(exceptPlayer) {
    if (activeSliderPlayer && activeSliderPlayer !== exceptPlayer && typeof activeSliderPlayer.pauseVideo === 'function') {
        try { activeSliderPlayer.pauseVideo(); } catch (e) {}
    }
    for (let id in activeLotsPlayers) {
        if (activeLotsPlayers[id] && activeLotsPlayers[id] !== exceptPlayer && typeof activeLotsPlayers[id].pauseVideo === 'function') {
            try { activeLotsPlayers[id].pauseVideo(); } catch (e) {}
        }
    }
    for (let id in activeApartmentsPlayers) {
        if (activeApartmentsPlayers[id] && activeApartmentsPlayers[id] !== exceptPlayer && typeof activeApartmentsPlayers[id].pauseVideo === 'function') {
            try { activeApartmentsPlayers[id].pauseVideo(); } catch (e) {}
        }
    }
    for (let id in activeHomesPlayers) {
        if (activeHomesPlayers[id] && activeHomesPlayers[id] !== exceptPlayer && typeof activeHomesPlayers[id].pauseVideo === 'function') {
            try { activeHomesPlayers[id].pauseVideo(); } catch (e) {}
        }
    }
}

function setSlide(index) {
    currentSlideIndex = index;
    const container = document.getElementById('detail-media-container');
    if (container && currentPropertyMedia[currentSlideIndex]) {
        const item = currentPropertyMedia[currentSlideIndex];
        
        if (activeSliderPlayer && typeof activeSliderPlayer.destroy === 'function') {
            try { activeSliderPlayer.destroy(); } catch (e) {}
            activeSliderPlayer = null;
        }

        container.innerHTML = '';

        if (item.type === 'video') {
            const videoId = item.url.split('/').pop();
            const playerDivId = 'yt-slider-player-' + Date.now();
            container.innerHTML = `<div id="${playerDivId}" class="w-full h-full"></div>`;
            
            const initPlayerCheck = setInterval(() => {
                if (window.YT && window.YT.Player) {
                    clearInterval(initPlayerCheck);
                    activeSliderPlayer = new YT.Player(playerDivId, {
                        videoId: videoId,
                        playerVars: { 'autoplay': 0, 'controls': 1, 'loop': 1, 'playlist': videoId, 'enablejsapi': 1 },
                        events: {
                            'onStateChange': (event) => {
                                if (event.data === YT.PlayerState.PLAYING) {
                                    pauseAllOtherPlayers(activeSliderPlayer);
                                }
                            }
                        }
                    });
                }
            }, 100);
        } else {
            container.innerHTML = `<img src="${item.url}" alt="Vista detallada del desarrollo" class="w-full h-full object-cover transition-all">`;
        }
    }

    document.querySelectorAll('.slider-dot').forEach((dot, idx) => {
        if (idx === currentSlideIndex) {
            dot.classList.add('bg-white', 'w-6');
            dot.classList.remove('bg-white/50', 'w-2.5');
        } else {
            dot.classList.remove('bg-white', 'w-6');
            dot.classList.add('bg-white/50', 'w-2.5');
        }
    });
}

function nextSlide() {
    if (currentPropertyMedia.length === 0) return;
    currentSlideIndex = (currentSlideIndex + 1) % currentPropertyMedia.length;
    setSlide(currentSlideIndex);
}

function prevSlide() {
    if (currentPropertyMedia.length === 0) return;
    currentSlideIndex = (currentSlideIndex - 1 + currentPropertyMedia.length) % currentPropertyMedia.length;
    setSlide(currentSlideIndex);
}

// --- SLIDER DE FOTOGRAFÍAS / RENDERS POR PROPIEDAD (lots, apartments, homes) Y MODAL SLIDER CON ZOOM ---
const propertyPhotoIndices = {};
let propertyPhotoRegistry = {};
let modalPropertyKey = null;
let modalPropertyPhotoIndex = 0;

let propertyPhotoModalScale = 1;
let propertyPhotoModalTranslateX = 0;
let propertyPhotoModalTranslateY = 0;
let propertyPhotoModalIsDragging = false;
let propertyPhotoModalStartX = 0;
let propertyPhotoModalStartY = 0;
let propertyPhotoModalInitialPinchDistance = 0;
let propertyPhotoModalInitialScale = 1;

function resetPropertyPhotoModalZoom() {
    propertyPhotoModalScale = 1;
    propertyPhotoModalTranslateX = 0;
    propertyPhotoModalTranslateY = 0;
    updatePropertyPhotoModalTransform();
}

function updatePropertyPhotoModalTransform() {
    const activeImg = document.querySelector('#propertyPhotosModalTrack .property-modal-slide-img[data-active="true"]');
    if (activeImg) {
        activeImg.style.transform = `translate(${propertyPhotoModalTranslateX}px, ${propertyPhotoModalTranslateY}px) scale(${propertyPhotoModalScale})`;
    }
    const percentEl = document.getElementById('propertyPhotosZoomPercent');
    if (percentEl) {
        percentEl.textContent = `${Math.round(propertyPhotoModalScale * 100)}%`;
    }
}

function zoomPropertyPhotoModal(delta) {
    propertyPhotoModalScale = Math.min(Math.max(1, propertyPhotoModalScale + delta), 5);
    if (propertyPhotoModalScale === 1) {
        propertyPhotoModalTranslateX = 0;
        propertyPhotoModalTranslateY = 0;
    }
    updatePropertyPhotoModalTransform();
}

function setPropertyPhotoSlide(propertyKey, total, index) {
    if (!total || total <= 0) return;
    const normalizedIndex = ((index % total) + total) % total;
    propertyPhotoIndices[propertyKey] = normalizedIndex;

    const track = document.getElementById(`property-photo-track-${propertyKey}`);
    if (track) {
        track.style.transform = `translateX(-${normalizedIndex * 100}%)`;
    }

    const counter = document.getElementById(`property-photo-counter-${propertyKey}`);
    if (counter) {
        counter.textContent = `${normalizedIndex + 1} / ${total}`;
    }

    const dots = document.querySelectorAll(`.property-photo-dot-${propertyKey}`);
    dots.forEach((dot, idx) => {
        if (idx === normalizedIndex) {
            dot.classList.add('bg-brand-primary', 'w-5');
            dot.classList.remove('bg-slate-300', 'w-2');
        } else {
            dot.classList.remove('bg-brand-primary', 'w-5');
            dot.classList.add('bg-slate-300', 'w-2');
        }
    });
}

function nextPropertyPhotoSlide(propertyKey, total) {
    const current = propertyPhotoIndices[propertyKey] || 0;
    setPropertyPhotoSlide(propertyKey, total, current + 1);
}

function prevPropertyPhotoSlide(propertyKey, total) {
    const current = propertyPhotoIndices[propertyKey] || 0;
    setPropertyPhotoSlide(propertyKey, total, current - 1);
}

function renderPropertyPhotographsSlider(property, propertyKey, propertyTitle, bleedClass = '-mx-5 w-[calc(100%+2.5rem)] md:mx-0 md:w-full md:rounded-xl border-y md:border', options = {}) {
    const items = Array.isArray(options.items) ? options.items : property?.photographs;
    if (!property || !Array.isArray(items) || items.length === 0) {
        return '';
    }

    const sectionTitle = options.sectionTitle || 'Fotografías:';
    const defaultLabel = options.defaultLabel || 'Fotografía';
    const iconName = options.icon || 'photo_library';
    const titleClass = options.titleClass || 'text-xs font-bold text-slate-700 uppercase flex items-center gap-1';
    const iconClass = options.iconClass || 'text-sm text-brand-primary';

    propertyPhotoIndices[propertyKey] = 0;
    propertyPhotoRegistry[propertyKey] = {
        propertyTitle: propertyTitle,
        photos: items
    };

    return `
        <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
                <span class="${titleClass}">
                    <span class="material-symbols-outlined ${iconClass}">${iconName}</span> ${sectionTitle}
                </span>
                <span id="property-photo-counter-${propertyKey}" class="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md tabular-nums">
                    1 / ${items.length}
                </span>
            </div>

            <div class="relative ${bleedClass} overflow-hidden border-slate-200 bg-slate-900 select-none">
                <div id="property-photo-track-${propertyKey}" class="flex transition-transform duration-300 ease-out" style="transform: translateX(0%);">
                    ${items.map((photo, pIdx) => {
                        const label = photo.display_name || defaultLabel;
                        const imgUrl = photo.public_id;

                        return `
                            <div class="w-full flex-shrink-0 flex flex-col bg-white">
                                <div onclick="openPropertyPhotosModal('${propertyKey}', ${pIdx})" class="w-full aspect-video bg-slate-900 overflow-hidden cursor-pointer">
                                    <img src="${imgUrl}" alt="${label}" class="w-full h-full object-cover">
                                </div>
                                <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-200/80">
                                    <span class="text-xs sm:text-sm font-bold text-brand-darkest block">${label}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${items.length > 1 ? `
                    <button type="button" onclick="prevPropertyPhotoSlide('${propertyKey}', ${items.length})" aria-label="Anterior" class="absolute left-2.5 top-[38%] -translate-y-1/2 bg-white/90 hover:bg-brand-primary text-slate-800 hover:text-white w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 shadow-md transition z-10">
                        <span class="material-symbols-outlined text-lg">chevron_left</span>
                    </button>
                    <button type="button" onclick="nextPropertyPhotoSlide('${propertyKey}', ${items.length})" aria-label="Siguiente" class="absolute right-2.5 top-[38%] -translate-y-1/2 bg-white/90 hover:bg-brand-primary text-slate-800 hover:text-white w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 shadow-md transition z-10">
                        <span class="material-symbols-outlined text-lg">chevron_right</span>
                    </button>
                ` : ''}
            </div>

            ${items.length > 1 ? `
                <div class="flex items-center justify-center gap-1.5 mt-2.5">
                    ${items.map((_, idx) => `
                        <button type="button" onclick="setPropertyPhotoSlide('${propertyKey}', ${items.length}, ${idx})" aria-label="Ir a elemento ${idx + 1}" class="property-photo-dot-${propertyKey} h-2 rounded-full transition-all ${idx === 0 ? 'bg-brand-primary w-5' : 'bg-slate-300 w-2'}"></button>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;
}

function ensurePropertyPhotosModalExists() {
    if (document.getElementById('propertyPhotosModal')) return;

    const modalHTML = `
        <div id="propertyPhotosModal" class="fixed inset-0 z-[9999] bg-black/95 hidden flex flex-col justify-between select-none touch-none">
            <div class="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 bg-black/70 backdrop-blur-md border-b border-white/10 z-20">
                <div class="min-w-0 pr-2">
                    <p id="propertyPhotosModalTitle" class="text-white/70 text-[11px] font-semibold uppercase tracking-wider truncate"></p>
                    <h4 id="propertyPhotosModalDisplayName" class="text-white font-bold text-sm sm:text-base truncate"></h4>
                </div>
                <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span id="propertyPhotosModalCounter" class="hidden sm:inline-block text-xs font-bold text-white/80 bg-white/10 px-2.5 py-1 rounded-full tabular-nums">1 / 1</span>
                    <button type="button" onclick="zoomPropertyPhotoModal(-0.5)" aria-label="Alejar" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition">
                        <span class="material-symbols-outlined text-lg sm:text-xl">remove</span>
                    </button>
                    <button type="button" onclick="resetPropertyPhotoModalZoom()" id="propertyPhotosZoomPercent" aria-label="Restablecer zoom" class="min-w-[3.25rem] px-2.5 h-9 sm:h-10 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center transition tabular-nums">
                        100%
                    </button>
                    <button type="button" onclick="zoomPropertyPhotoModal(0.5)" aria-label="Acercar" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition">
                        <span class="material-symbols-outlined text-lg sm:text-xl">add</span>
                    </button>
                    <button type="button" onclick="closePropertyPhotosModal()" aria-label="Cerrar fotografías" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition">
                        <span class="material-symbols-outlined text-lg sm:text-xl">close</span>
                    </button>
                </div>
            </div>

            <div id="propertyPhotosModalViewport" class="relative flex-1 w-full overflow-hidden flex items-center">
                <div id="propertyPhotosModalTrack" class="flex w-full h-full transition-transform duration-300 ease-out" style="transform: translateX(0%);"></div>

                <button type="button" id="propertyPhotosModalPrev" onclick="prevPropertyModalSlide()" aria-label="Fotografía anterior" class="hidden absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-brand-primary text-slate-900 hover:text-white flex items-center justify-center shadow-lg transition z-20">
                    <span class="material-symbols-outlined text-xl">chevron_left</span>
                </button>
                <button type="button" id="propertyPhotosModalNext" onclick="nextPropertyModalSlide()" aria-label="Fotografía siguiente" class="hidden absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-brand-primary text-slate-900 hover:text-white flex items-center justify-center shadow-lg transition z-20">
                    <span class="material-symbols-outlined text-xl">chevron_right</span>
                </button>
            </div>

            <div class="px-4 py-3 bg-black/70 border-t border-white/10 flex flex-col items-center gap-2">
                <p id="propertyPhotosModalCaption" class="text-white font-semibold text-xs sm:text-sm text-center"></p>
                <div id="propertyPhotosModalDots" class="flex items-center justify-center gap-1.5 flex-wrap"></div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const viewport = document.getElementById('propertyPhotosModalViewport');
    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.35 : -0.35;
        zoomPropertyPhotoModal(delta);
    }, { passive: false });

    viewport.addEventListener('dblclick', (e) => {
        e.preventDefault();
        if (propertyPhotoModalScale > 1) {
            resetPropertyPhotoModalZoom();
        } else {
            propertyPhotoModalScale = 2.5;
            updatePropertyPhotoModalTransform();
        }
    });

    viewport.addEventListener('mousedown', (e) => {
        if (propertyPhotoModalScale <= 1) return;
        propertyPhotoModalIsDragging = true;
        propertyPhotoModalStartX = e.clientX - propertyPhotoModalTranslateX;
        propertyPhotoModalStartY = e.clientY - propertyPhotoModalTranslateY;
    });

    window.addEventListener('mousemove', (e) => {
        if (!propertyPhotoModalIsDragging) return;
        propertyPhotoModalTranslateX = e.clientX - propertyPhotoModalStartX;
        propertyPhotoModalTranslateY = e.clientY - propertyPhotoModalStartY;
        updatePropertyPhotoModalTransform();
    });

    window.addEventListener('mouseup', () => {
        propertyPhotoModalIsDragging = false;
    });

    viewport.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
            propertyPhotoModalIsDragging = false;
            propertyPhotoModalInitialPinchDistance = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            propertyPhotoModalInitialScale = propertyPhotoModalScale;
        } else if (e.touches.length === 1) {
            touchStartX = e.touches[0].screenX;
            touchEndX = e.touches[0].screenX;
            if (propertyPhotoModalScale > 1) {
                propertyPhotoModalIsDragging = true;
                propertyPhotoModalStartX = e.touches[0].clientX - propertyPhotoModalTranslateX;
                propertyPhotoModalStartY = e.touches[0].clientY - propertyPhotoModalTranslateY;
            }
        }
    }, { passive: false });

    viewport.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
            e.preventDefault();
            const currentDistance = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            if (propertyPhotoModalInitialPinchDistance > 0) {
                const scaleFactor = currentDistance / propertyPhotoModalInitialPinchDistance;
                propertyPhotoModalScale = Math.min(Math.max(1, propertyPhotoModalInitialScale * scaleFactor), 5);
                if (propertyPhotoModalScale === 1) {
                    propertyPhotoModalTranslateX = 0;
                    propertyPhotoModalTranslateY = 0;
                }
                updatePropertyPhotoModalTransform();
            }
        } else if (e.touches.length === 1) {
            touchEndX = e.touches[0].screenX;
            if (propertyPhotoModalIsDragging && propertyPhotoModalScale > 1) {
                e.preventDefault();
                propertyPhotoModalTranslateX = e.touches[0].clientX - propertyPhotoModalStartX;
                propertyPhotoModalTranslateY = e.touches[0].clientY - propertyPhotoModalStartY;
                updatePropertyPhotoModalTransform();
            }
        }
    }, { passive: false });

    viewport.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) {
            propertyPhotoModalInitialPinchDistance = 0;
        }
        if (e.touches.length === 0) {
            if (!propertyPhotoModalIsDragging && propertyPhotoModalScale === 1) {
                const diff = touchEndX - touchStartX;
                if (diff < -50) nextPropertyModalSlide();
                if (diff > 50) prevPropertyModalSlide();
            }
            propertyPhotoModalIsDragging = false;
        }
    });

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('propertyPhotosModal');
        if (!modal || modal.classList.contains('hidden')) return;
        if (e.key === 'Escape') closePropertyPhotosModal();
        if (e.key === 'ArrowRight') nextPropertyModalSlide();
        if (e.key === 'ArrowLeft') prevPropertyModalSlide();
    });
}

function openPropertyPhotosModal(propertyKey, startIndex = 0) {
    const entry = propertyPhotoRegistry[propertyKey];
    if (!entry || !Array.isArray(entry.photos) || entry.photos.length === 0) return;

    ensurePropertyPhotosModalExists();
    modalPropertyKey = propertyKey;

    const modal = document.getElementById('propertyPhotosModal');
    const titleEl = document.getElementById('propertyPhotosModalTitle');
    const track = document.getElementById('propertyPhotosModalTrack');
    const prevBtn = document.getElementById('propertyPhotosModalPrev');
    const nextBtn = document.getElementById('propertyPhotosModalNext');
    const dotsContainer = document.getElementById('propertyPhotosModalDots');

    if (titleEl) titleEl.textContent = entry.propertyTitle || '';

    track.innerHTML = entry.photos.map((photo, idx) => {
        const label = photo.display_name || 'Fotografía';
        return `
            <div class="w-full h-full flex-shrink-0 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
                <img src="${photo.public_id}" alt="${label}" data-slide-idx="${idx}" data-active="false" class="property-modal-slide-img max-w-full max-h-[75vh] object-contain transition-transform duration-75 ease-out will-change-transform">
            </div>
        `;
    }).join('');

    const hasMultiple = entry.photos.length > 1;
    if (prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
    if (nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);

    if (dotsContainer) {
        dotsContainer.innerHTML = hasMultiple ? entry.photos.map((_, idx) => `
            <button type="button" onclick="setPropertyModalSlide(${idx})" aria-label="Ir a fotografía ${idx + 1}" class="property-modal-dot h-2 rounded-full transition-all bg-white/40 w-2"></button>
        `).join('') : '';
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setPropertyModalSlide(startIndex);
}

function setPropertyModalSlide(index) {
    const entry = propertyPhotoRegistry[modalPropertyKey];
    if (!entry || !entry.photos.length) return;

    const total = entry.photos.length;
    modalPropertyPhotoIndex = ((index % total) + total) % total;

    const prevImg = document.querySelector('#propertyPhotosModalTrack .property-modal-slide-img[data-active="true"]');
    if (prevImg) {
        prevImg.style.transform = 'translate(0px, 0px) scale(1)';
        prevImg.setAttribute('data-active', 'false');
    }

    const track = document.getElementById('propertyPhotosModalTrack');
    if (track) {
        track.style.transform = `translateX(-${modalPropertyPhotoIndex * 100}%)`;
    }

    const currentImg = document.querySelector(`#propertyPhotosModalTrack .property-modal-slide-img[data-slide-idx="${modalPropertyPhotoIndex}"]`);
    if (currentImg) {
        currentImg.setAttribute('data-active', 'true');
    }

    propertyPhotoModalScale = 1;
    propertyPhotoModalTranslateX = 0;
    propertyPhotoModalTranslateY = 0;
    updatePropertyPhotoModalTransform();

    const photo = entry.photos[modalPropertyPhotoIndex];
    const label = photo.display_name || 'Fotografía';

    const displayNameEl = document.getElementById('propertyPhotosModalDisplayName');
    const captionEl = document.getElementById('propertyPhotosModalCaption');
    const counterEl = document.getElementById('propertyPhotosModalCounter');

    if (displayNameEl) displayNameEl.textContent = label;
    if (captionEl) captionEl.textContent = label;
    if (counterEl) counterEl.textContent = `${modalPropertyPhotoIndex + 1} / ${total}`;

    document.querySelectorAll('.property-modal-dot').forEach((dot, idx) => {
        if (idx === modalPropertyPhotoIndex) {
            dot.classList.add('bg-brand-accent', 'w-5');
            dot.classList.remove('bg-white/40', 'w-2');
        } else {
            dot.classList.remove('bg-brand-accent', 'w-5');
            dot.classList.add('bg-white/40', 'w-2');
        }
    });
}

function nextPropertyModalSlide() {
    const entry = propertyPhotoRegistry[modalPropertyKey];
    if (!entry) return;
    setPropertyModalSlide(modalPropertyPhotoIndex + 1);
}

function prevPropertyModalSlide() {
    const entry = propertyPhotoRegistry[modalPropertyKey];
    if (!entry) return;
    setPropertyModalSlide(modalPropertyPhotoIndex - 1);
}

function closePropertyPhotosModal() {
    const modal = document.getElementById('propertyPhotosModal');
    if (!modal) return;
    resetPropertyPhotoModalZoom();
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    modalPropertyKey = null;
}

// --- Share Link ---
function setupShareLinks(propTitle) {
    const pageUrl = window.location.href;
    const pageUrlEncoded = encodeURIComponent(pageUrl);
    const shareText = encodeURIComponent(`Mira este increíble desarrollo en Plusvatan: ${propTitle}!`);
    
    const sheetWhatsappEl = document.getElementById('sheet-share-whatsapp');
    const sheetFacebookEl = document.getElementById('sheet-share-facebook');
    const sheetTwitterEl = document.getElementById('sheet-share-twitter');
    const sheetLinkedinEl = document.getElementById('sheet-share-linkedin');
    const shareUrlInput = document.getElementById('shareUrlInput');

    if (sheetWhatsappEl) sheetWhatsappEl.href = `https://api.whatsapp.com/send?text=${shareText}%20${pageUrlEncoded}`;
    if (sheetFacebookEl) sheetFacebookEl.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrlEncoded}`;
    if (sheetTwitterEl) sheetTwitterEl.href = `https://twitter.com/intent/tweet?text=${shareText}&url=${pageUrlEncoded}`;
    if (sheetLinkedinEl) sheetLinkedinEl.href = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrlEncoded}`;
    if (shareUrlInput) shareUrlInput.value = pageUrl;
}

function initDetailView() {
    const container = document.getElementById('detail-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    const prop = developments.find(item => item.id === idParam);

    if (!prop) {
        container.innerHTML = `
            <div class="text-center py-20">
                <span class="material-symbols-outlined text-6xl text-slate-300 mb-4">error</span>
                <h2 class="text-2xl font-bold text-slate-800 mb-2">Desarrollo no encontrado</h2>
                <p class="text-slate-500 mb-6">El desarrollo que estás buscando no existe o fue removido.</p>
                <a href="index.html#desarrollos" class="px-6 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-accent transition-colors">
                    Ir al Catálogo
                </a>
            </div>
        `;
        return;
    }

    document.title = `${prop.title} - Plusvatan`;

    currentPropertyMedia = prop.media;
    currentSlideIndex = 0;

    setupShareLinks(prop.title);

    const whatsappMessage = encodeURIComponent(`Hola, me interesa solicitar más información sobre el desarrollo ${prop.title}`);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

    const renderUnitActions = (unitTitle) => {
        const quoteUrl = buildUnitWhatsAppUrl(prop.title, unitTitle, 'quote');
        const visitUrl = buildUnitWhatsAppUrl(prop.title, unitTitle, 'visit');
        return `
            <div class="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a href="${quoteUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 bg-[#1FAF54] hover:bg-[#199647] text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow-sm text-xs sm:text-sm">
                    <span class="material-symbols-outlined text-base">request_quote</span>
                    <span>Cotizar</span>
                </a>
                <a href="${visitUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 bg-brand-primary hover:bg-brand-dark text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow-sm text-xs sm:text-sm">
                    <span class="material-symbols-outlined text-base">event</span>
                    <span>Agendar visita</span>
                </a>
            </div>
        `;
    };

    container.innerHTML = `
        <div class="w-full bg-slate-900 shadow-inner overflow-hidden mb-3 sm:mb-4">
            <div class="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
                <div id="slider-wrapper" class="relative w-full aspect-video max-h-[520px] mx-auto lg:rounded-3xl overflow-hidden bg-slate-900 select-none">

                    <div id="detail-media-container" class="w-full h-full"></div>
                    ${prop.media.length > 1 ? `
                        <button onclick="prevSlide()" aria-label="Multimedia anterior" class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-brand-primary text-slate-800 hover:text-white w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 shadow-xl transition z-20">
                            <span class="material-symbols-outlined text-xl">chevron_left</span>
                        </button>
                        <button onclick="nextSlide()" aria-label="Multimedia siguiente" class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-brand-primary text-slate-800 hover:text-white w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 shadow-xl transition z-20">
                            <span class="material-symbols-outlined text-xl">chevron_right</span>
                        </button>
                        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20" id="sliderDotsContainer">
                            ${prop.media.map((item, i) => `
                                <button onclick="setSlide(${i})" aria-label="Ir a multimedia ${i + 1}" class="slider-dot h-2.5 rounded-full ${i === 0 ? 'bg-brand-primary w-6' : 'bg-slate-300 w-2.5'} transition-all"></button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>

        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between mb-3 sm:mb-4 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <a href="index.html#desarrollos" class="inline-flex items-center gap-2 text-sm font-bold text-brand-dark hover:text-brand-primary transition-colors">
                    <span class="material-symbols-outlined text-base">arrow_back</span>
                    <span>Ir al Catálogo</span>
                </a>
                <button onclick="openShareModal()" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-white hover:bg-brand-primary text-slate-700 hover:text-white px-3.5 py-1.5 rounded-xl transition border border-slate-200 shadow-2xs group">
                    <span class="material-symbols-outlined text-lg text-brand-primary group-hover:text-white transition-colors">share</span>
                    <span>Compartir</span>
                </button>
            </div>

            <div class="bg-white overflow-hidden p-1">
                <div class="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-5">
                    <div>
                        <span class="text-xs font-extrabold uppercase text-brand-primary tracking-wider bg-brand-light/60 px-3 py-1 rounded-full border border-brand-primary/20">
                            ${Array.isArray(prop.categoryLabel) ? prop.categoryLabel.join(", ") : prop.categoryLabel}
                        </span>
                        <h1 class="text-3xl sm:text-4xl font-extrabold text-brand-darkest mt-1.5">${prop.title}</h1>
                        <p class="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
                            <span class="material-symbols-outlined text-brand-primary text-base">location_on</span>
                            ${prop.location}
                        </p>
                    </div>
                    <div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex gap-6 text-right">
                        <div>
                            <span class="block text-xs text-slate-500 uppercase font-semibold">Superficie</span>
                            <strong class="text-sm sm:text-base text-brand-darkest font-bold">${prop.size}</strong>
                        </div>
                        <div>
                            <span class="block text-xs text-slate-500 uppercase font-semibold">Inversión Desde</span>
                            <strong class="text-base sm:text-xl text-brand-primary font-extrabold">${prop.price}</strong>
                        </div>
                    </div>
                </div>

                <div class="mb-5 sm:mb-6 text-slate-600 text-sm leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <h3 class="font-bold text-brand-darkest text-sm uppercase mb-1.5">Descripción del Desarrollo:</h3>
                    <p>${prop.description}</p>
                </div>
                
                <!-- LISTA DE LOTES -->
                ${prop.lots && prop.lots.length > 0 ? `
                <div class="mb-8">
                    <h3 class="font-bold text-sm uppercase text-slate-700 mb-4 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-brand-primary text-lg">square_foot</span> Lotes Disponibles:
                    </h3>
                    <div class="flex flex-col gap-6">
                        ${prop.lots.map((lot, index) => {
                            const lotPlayerDivId = `yt-lote-player-${index}-${Date.now()}`;
                            const hasVideo = lot.video_url && lot.video_url.includes('youtube.com/embed');
                            const videoId = hasVideo ? lot.video_url.split('/').pop() : '';
                            const hasDiscount = lot.price.discount && lot.price.discount.trim() !== '';
                            const safeTitle = lot.title.replace(/'/g, "\\'");

                            return `
                            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col md:flex-row items-stretch">
                                <div class="w-full md:w-5/12 bg-slate-50 p-4 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col justify-start gap-4">
                                    <div>
                                        <h4 class="font-extrabold text-brand-darkest text-base mb-3 text-center md:text-left">
                        <a href="propiedad.html?dev=${encodeURIComponent(prop.id)}&type=lots&id=${encodeURIComponent(lot.id)}" class="hover:text-brand-primary transition-colors underline decoration-brand-primary/30 hover:decoration-brand-primary">
                            ${lot.title}
                        </a>
                    </h4>
                    <div onclick="openBlueprintModal('${lot.blueprint_url}', '${safeTitle}')" title="Clic para ampliar plano" class="relative group w-full aspect-square bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-2 mb-3 cursor-zoom-in">
                                            <img src="${lot.blueprint_url}" alt="${lot.title}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105">
                                            <span class="absolute bottom-2.5 right-2.5 w-8 h-8 bg-brand-primary text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition">
                                                <span class="material-symbols-outlined text-base">fullscreen</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                                        <span class="block text-xs font-bold text-brand-primary uppercase mb-1">Medidas:</span>
                                        <div class="grid grid-cols-3 gap-1 text-center text-xs text-slate-700 font-medium">
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Total</span>${lot.dimensions.total_area}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Frente</span>${lot.dimensions.front}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Fondo</span>${lot.dimensions.depth}</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="w-full md:w-7/12 p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div class="mb-4 bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 flex items-center justify-between">
                                            ${hasDiscount ? `
                                                <div>
                                                    <span class="block text-[11px] font-bold text-slate-500 uppercase">Precio de Lista:</span>
                                                    <span class="text-sm font-semibold text-slate-600 line-through">${lot.price.list_price}</span>
                                                    <span class="ml-2 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">-${lot.price.discount}</span>
                                                </div>
                                                <div class="text-right">
                                                    <span class="block text-[11px] font-bold text-brand-primary uppercase">Precio Final:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${lot.price.final_price || lot.price.list_price}</span>
                                                </div>
                                            ` : `
                                                <div class="w-full flex items-center justify-between">
                                                    <span class="text-[11px] font-bold text-brand-primary uppercase">Precio de Lista:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${lot.price.list_price}</span>
                                                </div>
                                            `}
                                        </div>
                                        <div class="mb-4">
                                            <span class="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1">
                                                <span class="material-symbols-outlined text-sm text-brand-primary">payments</span> Financiamiento:
                                            </span>
                                            <div class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <p><strong>Entrega:</strong> ${lot.financing.delivery}</p>
                                                <p><strong>Apartado:</strong> ${lot.financing.reservation}</p>
                                                <p><strong>Enganche:</strong> ${lot.financing.down_payment}</p>
                                                <p><strong>Métodos de pago:</strong></p>
                                                <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-200">
                                                    ${lot.financing.payment_methods.map(pm => `<span class="bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px] font-medium text-slate-700">${pm}</span>`).join('')}
                                                </div>
                                            </div>
                                        </div>
                                        ${lot.description && lot.description.length > 0 ? `
                                            <div class="mb-4 flex flex-wrap gap-2">
                                                ${lot.description.map(feat => `<span class="text-xs font-semibold text-slate-700 bg-brand-light/60 px-2.5 py-1 rounded-lg border border-brand-primary/20 flex items-center gap-1"><span class="material-symbols-outlined text-xs text-brand-primary">check_circle</span>${feat}</span>`).join('')}
                                            </div>
                                        ` : ''}
                                        ${Array.isArray(lot.renders) && lot.renders.length > 0 ? renderPropertyPhotographsSlider(
                                            lot,
                                            `${prop.id}-lot-render-${lot.id || index}`,
                                            lot.title,
                                            undefined,
                                            {
                                                items: lot.renders,
                                                sectionTitle: 'Renders:',
                                                defaultLabel: 'Render',
                                                icon: 'view_in_ar'
                                            }
                                        ) : ''}
                                        ${renderPropertyPhotographsSlider(lot, `${prop.id}-lot-${lot.id || index}`, lot.title)}
                                    </div>
                                    <div>
                                        ${hasVideo ? `
                                            <div class="mt-4 pt-4 border-t border-slate-100 -mx-5 px-5 md:mx-0 md:px-0">
                                                <span class="block text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-1">
                                                    <span class="material-symbols-outlined text-sm text-brand-primary">play_circle</span> Video Recorrido:
                                                </span>
                                                <div class="-mx-5 md:mx-0 w-[calc(100%+2.5rem)] md:w-full aspect-video rounded-none md:rounded-xl overflow-hidden bg-slate-900 shadow-inner relative">
                                                    <div id="${lotPlayerDivId}" class="w-full h-full" data-videoid="${videoId}"></div>
                                                </div>
                                            </div>
                                        ` : ''}
                                        ${renderUnitActions(lot.title)}
                                    </div>
                                </div>
                            </div>
                        `;}).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- LISTA DE DEPARTAMENTOS -->
                ${prop.apartments && prop.apartments.length > 0 ? `
                <div class="mb-8">
                    <h3 class="font-bold text-sm uppercase text-slate-700 mb-4 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-brand-primary text-lg">apartment</span> Departamentos Disponibles:
                    </h3>
                    <div class="flex flex-col gap-6">
                        ${prop.apartments.map((apt, index) => {
                            const aptPlayerDivId = `yt-apt-player-${index}-${Date.now()}`;
                            const hasVideo = apt.video_url && apt.video_url.includes('youtube.com/embed');
                            const videoId = hasVideo ? apt.video_url.split('/').pop() : '';
                            const hasDiscount = apt.price.discount && apt.price.discount.trim() !== '';
                            const safeTitle = apt.title.replace(/'/g, "\\'");

                            return `
                            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col md:flex-row items-stretch">
                                <div class="w-full md:w-5/12 bg-slate-50 p-4 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col justify-start gap-4">
                                    <div>
                                        <h4 class="font-extrabold text-brand-darkest text-base mb-3 text-center md:text-left">
                        <a href="propiedad.html?dev=${encodeURIComponent(prop.id)}&type=apartments&id=${encodeURIComponent(apt.id)}" class="hover:text-brand-primary transition-colors underline decoration-brand-primary/30 hover:decoration-brand-primary">
                            ${apt.title}
                        </a>
                    </h4>
                                        <div onclick="openBlueprintModal('${apt.blueprint_url}', '${safeTitle}')" title="Clic para ampliar plano" class="relative group w-full aspect-square bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-2 mb-3 cursor-zoom-in">
                                            <img src="${apt.blueprint_url}" alt="${apt.title}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105">
                                            <span class="absolute bottom-2.5 right-2.5 w-8 h-8 bg-brand-primary text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition">
                                                <span class="material-symbols-outlined text-base">fullscreen</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                                        <span class="block text-xs font-bold text-brand-primary uppercase mb-1">Medidas:</span>
                                        <div class="grid grid-cols-3 gap-1 text-center text-xs text-slate-700 font-medium">
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Total</span>${apt.dimensions.total_area}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Frente</span>${apt.dimensions.front}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Fondo</span>${apt.dimensions.depth}</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="w-full md:w-7/12 p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div class="mb-4 bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 flex items-center justify-between">
                                            ${hasDiscount ? `
                                                <div>
                                                    <span class="block text-[11px] font-bold text-slate-500 uppercase">Precio de Lista:</span>
                                                    <span class="text-sm font-semibold text-slate-600 line-through">${apt.price.list_price}</span>
                                                    <span class="ml-2 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">-${apt.price.discount}</span>
                                                </div>
                                                <div class="text-right">
                                                    <span class="block text-[11px] font-bold text-brand-primary uppercase">Precio Final:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${apt.price.final_price || apt.price.list_price}</span>
                                                </div>
                                            ` : `
                                                <div class="w-full flex items-center justify-between">
                                                    <span class="text-[11px] font-bold text-brand-primary uppercase">Precio de Lista:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${apt.price.list_price}</span>
                                                </div>
                                            `}
                                        </div>
                                        <div class="mb-4">
                                            <span class="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1">
                                                <span class="material-symbols-outlined text-sm text-brand-primary">payments</span> Financiamiento:
                                            </span>
                                            <div class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <p><strong>Entrega:</strong> ${apt.financing.delivery}</p>
                                                <p><strong>Apartado:</strong> ${apt.financing.reservation}</p>
                                                <p><strong>Enganche:</strong> ${apt.financing.down_payment}</p>
                                                <p><strong>Métodos de pago:</strong></p>
                                                <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-200">
                                                    ${apt.financing.payment_methods.map(pm => `<span class="bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px] font-medium text-slate-700">${pm}</span>`).join('')}
                                                </div>
                                            </div>
                                        </div>
                                        ${apt.description && apt.description.length > 0 ? `
                                            <div class="mb-4">
                                                <span class="block text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-1">
                                                    <span class="material-symbols-outlined text-sm text-brand-primary">list_alt</span> Descripción:
                                                </span>
                                                <ul class="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                    ${apt.description.map(feat => `
                                                        <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2">
                                                            <span class="material-symbols-outlined text-brand-primary text-base shrink-0">check_circle</span>
                                                            <span>${feat}</span>
                                                        </li>
                                                    `).join('')}
                                                </ul>
                                            </div>
                                        ` : ''}
                                        ${Array.isArray(apt.renders) && apt.renders.length > 0 ? renderPropertyPhotographsSlider(
                                            apt,
                                            `${prop.id}-apt-render-${apt.id || index}`,
                                            apt.title,
                                            undefined,
                                            {
                                                items: apt.renders,
                                                sectionTitle: 'Renders:',
                                                defaultLabel: 'Render',
                                                icon: 'view_in_ar'
                                            }
                                        ) : ''}
                                        ${renderPropertyPhotographsSlider(apt, `${prop.id}-apt-${apt.id || index}`, apt.title)}
                                    </div>
                                    <div>
                                        ${hasVideo ? `
                                            <div class="mt-4 pt-4 border-t border-slate-100 -mx-5 px-5 md:mx-0 md:px-0">
                                                <span class="block text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-1">
                                                    <span class="material-symbols-outlined text-sm text-brand-primary">play_circle</span> Video Recorrido:
                                                </span>
                                                <div class="-mx-5 md:mx-0 w-[calc(100%+2.5rem)] md:w-full aspect-video rounded-none md:rounded-xl overflow-hidden bg-slate-900 shadow-inner relative">
                                                    <div id="${aptPlayerDivId}" class="w-full h-full" data-videoid="${videoId}"></div>
                                                </div>
                                            </div>
                                        ` : ''}
                                        ${renderUnitActions(apt.title)}
                                    </div>
                                </div>
                            </div>
                        `;}).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- LISTA DE VIVIENDAS -->
                ${prop.homes && prop.homes.length > 0 ? `
                <div class="mb-8">
                    <h3 class="font-bold text-sm uppercase text-slate-700 mb-4 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-brand-primary text-lg">home</span> Viviendas Disponibles:
                    </h3>
                    <div class="flex flex-col gap-6">
                        ${prop.homes.map((home, index) => {
                            const homePlayerDivId = `yt-home-player-${index}-${Date.now()}`;
                            const hasVideo = home.video_url && home.video_url.includes('youtube.com/embed');
                            const videoId = hasVideo ? home.video_url.split('/').pop() : '';
                            const hasDiscount = home.price.discount && home.price.discount.trim() !== '';
                            const safeTitle = home.title.replace(/'/g, "\\'");

                            return `
                            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col md:flex-row items-stretch">
                                <div class="w-full md:w-5/12 bg-slate-50 p-4 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col justify-start gap-4">
                                    <div>
                                        <h4 class="font-extrabold text-brand-darkest text-base mb-3 text-center md:text-left">
                        <a href="propiedad.html?dev=${encodeURIComponent(prop.id)}&type=homes&id=${encodeURIComponent(home.id)}" class="hover:text-brand-primary transition-colors underline decoration-brand-primary/30 hover:decoration-brand-primary">
                            ${home.title}
                        </a>
                    </h4>
                                        <div onclick="openBlueprintModal('${home.blueprint_url}', '${safeTitle}')" title="Clic para ampliar plano" class="relative group w-full aspect-square bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-2 mb-3 cursor-zoom-in">
                                            <img src="${home.blueprint_url}" alt="${home.title}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105">
                                            <span class="absolute bottom-2.5 right-2.5 w-8 h-8 bg-brand-primary text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition">
                                                <span class="material-symbols-outlined text-base">fullscreen</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                                        <span class="block text-xs font-bold text-brand-primary uppercase mb-1">Medidas:</span>
                                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-1 text-center text-xs text-slate-700 font-medium">
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Total</span>${home.dimensions.total_area}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Construcción</span>${home.dimensions.built_area}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Frente</span>${home.dimensions.front}</div>
                                            <div class="bg-slate-50 p-1 rounded"><span class="block text-[10px] text-slate-400">Fondo</span>${home.dimensions.depth}</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="w-full md:w-7/12 p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div class="mb-4 bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 flex items-center justify-between">
                                            ${hasDiscount ? `
                                                <div>
                                                    <span class="block text-[11px] font-bold text-slate-500 uppercase">Precio de Lista:</span>
                                                    <span class="text-sm font-semibold text-slate-600 line-through">${home.price.list_price}</span>
                                                    <span class="ml-2 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">-${home.price.discount}</span>
                                                </div>
                                                <div class="text-right">
                                                    <span class="block text-[11px] font-bold text-brand-primary uppercase">Precio Final:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${home.price.final_price || home.price.list_price}</span>
                                                </div>
                                            ` : `
                                                <div class="w-full flex items-center justify-between">
                                                    <span class="text-[11px] font-bold text-brand-primary uppercase">Precio de Lista:</span>
                                                    <span class="text-lg sm:text-xl font-extrabold text-brand-darkest">${home.price.list_price}</span>
                                                </div>
                                            `}
                                        </div>
                                        <div class="mb-4">
                                            <span class="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1">
                                                <span class="material-symbols-outlined text-sm text-brand-primary">payments</span> Financiamiento:
                                            </span>
                                            <div class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <p><strong>Entrega:</strong> ${home.financing.delivery}</p>
                                                <p><strong>Apartado:</strong> ${home.financing.reservation}</p>
                                                <p><strong>Enganche:</strong> ${home.financing.down_payment}</p>
                                                <p><strong>Métodos de pago:</strong></p>
                                                <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-200">
                                                    ${home.financing.payment_methods.map(pm => `<span class="bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px] font-medium text-slate-700">${pm}</span>`).join('')}
                                                </div>
                                            </div>
                                        </div>
                                        ${home.description && home.description.length > 0 ? `
                                            <div class="mb-4">
                                                <span class="block text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-1">
                                                    <span class="material-symbols-outlined text-sm text-brand-primary">list_alt</span> Descripción:
                                                </span>
                                                <ul class="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                    ${home.description.map(feat => `
                                                        <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2">
                                                            <span class="material-symbols-outlined text-brand-primary text-base shrink-0">check_circle</span>
                                                            <span>${feat}</span>
                                                        </li>
                                                    `).join('')}
                                                </ul>
                                            </div>
                                        ` : ''}
                                        ${Array.isArray(home.renders) && home.renders.length > 0 ? renderPropertyPhotographsSlider(
                                            home,
                                            `${prop.id}-home-render-${home.id || index}`,
                                            home.title,
                                            undefined,
                                            {
                                                items: home.renders,
                                                sectionTitle: 'Renders:',
                                                defaultLabel: 'Render',
                                                icon: 'view_in_ar'
                                            }
                                        ) : ''}
                                        ${renderPropertyPhotographsSlider(home, `${prop.id}-home-${home.id || index}`, home.title)}
                                    </div>
                                    <div>
                                        ${hasVideo ? `
                                            <div class="mt-4 pt-4 border-t border-slate-100 -mx-5 px-5 md:mx-0 md:px-0">
                                                <span class="block text-xs font-bold text-slate-700 uppercase mb-2 flex items-center gap-1">
                                                    <span class="material-symbols-outlined text-sm text-brand-primary">play_circle</span> Video Recorrido:
                                                </span>
                                                <div class="-mx-5 md:mx-0 w-[calc(100%+2.5rem)] md:w-full aspect-video rounded-none md:rounded-xl overflow-hidden bg-slate-900 shadow-inner relative">
                                                    <div id="${homePlayerDivId}" class="w-full h-full" data-videoid="${videoId}"></div>
                                                </div>
                                            </div>
                                        ` : ''}
                                        ${renderUnitActions(home.title)}
                                    </div>
                                </div>
                            </div>
                        `;}).join('')}
                    </div>
                </div>
                ` : ''}

                <!-- Amenidades -->
                ${prop.amenities && prop.amenities.length > 0 ? `
                <div class="mb-8">
                    <h3 class="font-bold text-xs uppercase text-brand-darkest mb-3 flex items-center gap-1.5"><span class="material-symbols-outlined text-brand-primary text-lg">spa</span> Amenidades:</h3>
                    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            ${prop.amenities.map(item => `
                                <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2 leading-tight">
                                    <span class="material-symbols-outlined text-brand-accent text-base shrink-0">check_circle</span>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                ` : ''}
                
                <div class="mb-8">
                    <h3 class="font-bold text-xs uppercase text-brand-darkest mb-3 flex items-center gap-1.5"><span class="material-symbols-outlined text-brand-primary text-lg">manufacturing</span> Infraestructura y servicios:</h3>
                    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            ${prop.infrastructure.map(item => `
                                <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2 leading-tight">
                                    <span class="material-symbols-outlined text-brand-accent text-base shrink-0">check_circle</span>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="mb-8">
                    <h3 class="font-bold text-xs uppercase text-brand-darkest mb-3 flex items-center gap-1.5"><span class="material-symbols-outlined text-brand-primary text-lg">explore</span> Ubicación Estratégica:</h3>
                    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            ${prop.strategicLocation.map(item => `
                                <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2 leading-tight">
                                    <span class="material-symbols-outlined text-brand-accent text-base shrink-0">check_circle</span>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <div class="mb-8">
                    <h3 class="font-bold text-xs uppercase text-brand-darkest mb-3 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-brand-primary text-lg">map</span> Ubicación:
                    </h3>
                    <div class="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                        <iframe src="${prop.mapUrl}" class="w-full h-full border-0" allowfullscreen="" loading="lazy" title="Mapa de ubicación del desarrollo"></iframe>
                    </div>
                </div>

                <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-4 px-6 bg-brand-primary hover:bg-brand-dark text-white font-bold rounded-2xl text-center flex items-center justify-center gap-3 transition-colors shadow-lg text-base sm:text-lg">
                    <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                    <span>Solicitar más información</span>
                </a>
            </div>
        </div>
    `;

    setSlide(0);
    initSliderTouchSwipe();

    const initAvailableCheck = setInterval(() => {
        if (window.YT && window.YT.Player) {
            clearInterval(initAvailableCheck);

            if (prop.lots) {
                prop.lots.forEach((lot) => {
                    if (lot.video_url && lot.video_url.includes('youtube.com/embed')) {
                        const lotVideoId = lot.video_url.split('/').pop();
                        const element = document.querySelector(`div[data-videoid="${lotVideoId}"]`);
                        if (element && element.id && !activeLotsPlayers[element.id]) {
                            activeLotsPlayers[element.id] = new YT.Player(element.id, {
                                videoId: lotVideoId,
                                playerVars: { 'autoplay': 0, 'controls': 1, 'enablejsapi': 1 },
                                events: {
                                    'onStateChange': (event) => {
                                        if (event.data === YT.PlayerState.PLAYING) {
                                            pauseAllOtherPlayers(activeLotsPlayers[element.id]);
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
            }

            if (prop.apartments) {
                prop.apartments.forEach((apt) => {
                    if (apt.video_url && apt.video_url.includes('youtube.com/embed')) {
                        const aptVideoId = apt.video_url.split('/').pop();
                        const element = document.querySelector(`div[data-videoid="${aptVideoId}"]`);
                        if (element && element.id && !activeApartmentsPlayers[element.id]) {
                            activeApartmentsPlayers[element.id] = new YT.Player(element.id, {
                                videoId: aptVideoId,
                                playerVars: { 'autoplay': 0, 'controls': 1, 'enablejsapi': 1 },
                                events: {
                                    'onStateChange': (event) => {
                                        if (event.data === YT.PlayerState.PLAYING) {
                                            pauseAllOtherPlayers(activeApartmentsPlayers[element.id]);
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
            }

            if (prop.homes) {
                prop.homes.forEach((home) => {
                    if (home.video_url && home.video_url.includes('youtube.com/embed')) {
                        const homeVideoId = home.video_url.split('/').pop();
                        const element = document.querySelector(`div[data-videoid="${homeVideoId}"]`);
                        if (element && element.id && !activeHomesPlayers[element.id]) {
                            activeHomesPlayers[element.id] = new YT.Player(element.id, {
                                videoId: homeVideoId,
                                playerVars: { 'autoplay': 0, 'controls': 1, 'enablejsapi': 1 },
                                events: {
                                    'onStateChange': (event) => {
                                        if (event.data === YT.PlayerState.PLAYING) {
                                            pauseAllOtherPlayers(activeHomesPlayers[element.id]);
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
            }
        }
    }, 100);
}

function initSliderTouchSwipe() {
    const sliderWrapper = document.getElementById('slider-wrapper');
    if (!sliderWrapper) return;

    let touchStartX = 0;
    let touchEndX = 0;

    sliderWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
            nextSlide();
        }
        if (touchEndX > touchStartX + threshold) {
            prevSlide();
        }
    }
}

function initContactForm() {
    const ladaSelect = document.getElementById('lada');
    const phoneInput = document.getElementById('phone');
    const contactForm = document.getElementById('contact-form');

    if (ladaSelect && phoneInput) {
        function updatePhoneValidation() {
            const selectedOption = ladaSelect.options[ladaSelect.selectedIndex];
            const digits = selectedOption.getAttribute('data-digits') || "10";
            phoneInput.setAttribute('minlength', digits);
            phoneInput.setAttribute('maxlength', digits);
            phoneInput.setAttribute('pattern', `\\d{${digits}}`);
            phoneInput.setAttribute('placeholder', `${digits} dígitos`);
            phoneInput.value = '';
        }
        ladaSelect.addEventListener('change', updatePhoneValidation);
        updatePhoneValidation();
    }

    if (contactForm) {
        const submitBtn = document.getElementById('submit-btn');
        const submitBtnText = document.getElementById('submit-btn-text');
        const formResponse = document.getElementById('form-response');

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            submitBtn.disabled = true;
            if (submitBtnText) submitBtnText.textContent = 'Enviando...';

            if (formResponse) {
                formResponse.classList.add('hidden');
                formResponse.className = 'hidden p-4 rounded-xl text-sm font-medium transition-all text-center';
            }

            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    if (formResponse) {
                        formResponse.classList.remove('hidden');
                        formResponse.classList.add('bg-emerald-100', 'text-emerald-800', 'border', 'border-emerald-200');
                        formResponse.innerHTML = '¡Su mensaje ha sido enviado exitosamente! Un asesor se pondrá en contacto pronto.';
                    }
                    contactForm.reset();
                    if (ladaSelect && phoneInput) {
                        const event = new Event('change');
                        ladaSelect.dispatchEvent(event);
                    }
                } else {
                    throw new Error('Ocurrió un error al enviar el formulario.');
                }
            } catch (error) {
                if (formResponse) {
                    formResponse.classList.remove('hidden');
                    formResponse.classList.add('bg-red-100', 'text-red-800', 'border', 'border-red-200');
                    formResponse.innerHTML = '¡Hubo un problema al enviar su mensaje! Inténtelo más tarde o contáctenos por WhatsApp.';
                }
            } finally {
                submitBtn.disabled = false;
                if (submitBtnText) submitBtnText.textContent = 'Enviar Información';
            }
        });
    }
}

// --- VISTA DE DETALLE INDIVIDUAL DE PROPIEDAD (propiedad.html) ---
function initPropertyDetailView() {
    const container = document.getElementById('property-detail-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const devId = urlParams.get('dev');
    const unitType = urlParams.get('type'); // 'lots', 'apartments', 'homes'
    const unitId = urlParams.get('id');

    let prop = null;
    let unit = null;
    let resolvedType = unitType;

    if (devId) {
        prop = developments.find(d => d.id === devId);
        if (prop) {
            const typesToSearch = unitType ? [unitType] : ['lots', 'apartments', 'homes'];
            for (const t of typesToSearch) {
                if (Array.isArray(prop[t])) {
                    const found = prop[t].find(item => item.id === unitId);
                    if (found) {
                        unit = found;
                        resolvedType = t;
                        break;
                    }
                }
            }
        }
    } else if (unitId) {
        for (const d of developments) {
            for (const t of ['lots', 'apartments', 'homes']) {
                if (Array.isArray(d[t])) {
                    const found = d[t].find(item => item.id === unitId);
                    if (found) {
                        prop = d;
                        unit = found;
                        resolvedType = t;
                        break;
                    }
                }
            }
            if (unit) break;
        }
    }

    if (!prop || !unit) {
        container.innerHTML = `
            <div class="max-w-3xl mx-auto px-4 text-center py-20">
                <span class="material-symbols-outlined text-6xl text-slate-300 mb-4">error</span>
                <h2 class="text-2xl font-bold text-slate-800 mb-2">Propiedad no encontrada</h2>
                <p class="text-slate-500 mb-6">La propiedad que estás buscando no existe o fue removida.</p>
                <a href="index.html#desarrollos" class="px-6 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-accent transition-colors">
                    Ir al Catálogo
                </a>
            </div>
        `;
        return;
    }

    document.title = `${unit.title} - ${prop.title} | Plusvatan`;
    setupShareLinks(`${unit.title} - ${prop.title}`);

    const devUrl = `desarrollo.html?id=${encodeURIComponent(prop.id)}`;
    const typeLabelMap = {
        lots: 'Lote Residencial',
        apartments: 'Departamento',
        homes: 'Vivienda'
    };
    const typeBadge = typeLabelMap[resolvedType] || 'Propiedad';

    const hasDiscount = unit.price && unit.price.discount && unit.price.discount.trim() !== '';
    const hasVideo = unit.video_url && unit.video_url.includes('youtube.com/embed');
    const videoId = hasVideo ? unit.video_url.split('/').pop().split('?')[0] : '';
    const playerDivId = `yt-single-prop-player-${Date.now()}`;
    const safeTitle = unit.title.replace(/'/g, "\\'");

    const quoteUrl = buildUnitWhatsAppUrl(prop.title, unit.title, 'quote');
    const visitUrl = buildUnitWhatsAppUrl(prop.title, unit.title, 'visit');

    const renderListBlock = (title, icon, items) => {
        if (!Array.isArray(items) || items.length === 0) return '';
        return `
            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <h3 class="font-bold text-brand-darkest text-sm uppercase mb-3 flex items-center gap-2">
                    <span class="material-symbols-outlined text-brand-primary text-lg">${icon}</span>
                    ${title}
                </h3>
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${items.map(item => `
                        <li class="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                            <span class="material-symbols-outlined text-brand-primary text-base shrink-0 mt-0.5">check_circle</span>
                            <span>${item}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    };

    container.innerHTML = `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Barra superior: Ir al Desarrollo y Compartir -->
            <div class="flex items-center justify-between mb-4 sm:mb-5 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <a href="${devUrl}" class="inline-flex items-center gap-2 text-sm font-bold text-brand-dark hover:text-brand-primary transition-colors">
                    <span class="material-symbols-outlined text-base">arrow_back</span>
                    <span>Ir al Desarrollo</span>
                </a>
                <button onclick="openShareModal()" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-white hover:bg-brand-primary text-slate-700 hover:text-white px-3.5 py-1.5 rounded-xl transition border border-slate-200 shadow-2xs group">
                    <span class="material-symbols-outlined text-lg text-brand-primary group-hover:text-white transition-colors">share</span>
                    <span>Compartir</span>
                </button>
            </div>

            <!-- Encabezado: Tipo, Título y Etiqueta con nombre y link del desarrollo -->
            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 mb-6">
                <span class="inline-block text-xs font-extrabold uppercase text-brand-primary tracking-wider bg-brand-light/60 px-3 py-1 rounded-full border border-brand-primary/20">
                    ${unit.financing.delivery ? `<p>${unit.financing.delivery === 'Inmediata'?'Entrega Inmediata' : 'Preventa'}</p>` : ''}
                </span>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-brand-darkest mt-2">${unit.title}</h1>

                <!-- Etiqueta con el nombre y link del desarrollo debajo del título -->
                <div class="mt-2.5 flex flex-wrap items-center gap-2">
                    <a href="${devUrl}" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-primary bg-emerald-50 hover:bg-brand-primary hover:text-white px-3.5 py-1.5 rounded-full border border-brand-primary/25 transition-colors">
                        <span class="material-symbols-outlined text-base">domain</span>
                        <span>${prop.title}</span>
                        <span class="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                    ${prop.location ? `
                        <span class="text-xs sm:text-sm text-slate-500 flex items-center gap-1">
                            <span class="material-symbols-outlined text-brand-primary text-base">location_on</span>
                            ${prop.location}
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Bloque Principal: Plano, Medidas, Precio y Financiamiento -->
            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col md:flex-row items-stretch mb-6">
                <div class="w-full md:w-5/12 bg-slate-50 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col justify-between gap-4">
                    <div onclick="openBlueprintModal('${unit.blueprint_url}', '${safeTitle}')" title="Clic para ampliar plano" class="relative group w-full aspect-square bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-2 cursor-zoom-in">
                        <img src="${unit.blueprint_url}" alt="${unit.title}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105">
                        <span class="absolute bottom-2.5 right-2.5 w-8 h-8 bg-brand-primary text-white rounded-lg flex items-center justify-center opacity-90 group-hover:opacity-100 transition">
                            <span class="material-symbols-outlined text-base">fullscreen</span>
                        </span>
                    </div>

                    ${unit.dimensions ? `
                        <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                            <span class="block text-xs font-bold text-brand-primary uppercase mb-1.5">Medidas:</span>
                            <div class="grid ${unit.dimensions.built_area ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-1.5 text-center text-xs text-slate-700 font-medium">
                                ${unit.dimensions.total_area ? `<div class="bg-slate-50 p-1.5 rounded"><span class="block text-[10px] text-slate-400">Total</span>${unit.dimensions.total_area}</div>` : ''}
                                ${unit.dimensions.built_area ? `<div class="bg-slate-50 p-1.5 rounded"><span class="block text-[10px] text-slate-400">Construcción</span>${unit.dimensions.built_area}</div>` : ''}
                                ${unit.dimensions.front ? `<div class="bg-slate-50 p-1.5 rounded"><span class="block text-[10px] text-slate-400">Frente</span>${unit.dimensions.front}</div>` : ''}
                                ${unit.dimensions.depth ? `<div class="bg-slate-50 p-1.5 rounded"><span class="block text-[10px] text-slate-400">Fondo</span>${unit.dimensions.depth}</div>` : ''}
                            </div>
                        </div>
                    ` : ''}
                </div>

                <div class="w-full md:w-7/12 p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                        <!-- Precio -->
                        <div class="mb-4 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-center justify-between">
                            ${hasDiscount ? `
                                <div>
                                    <span class="block text-[11px] font-bold text-slate-500 uppercase">Precio de Lista:</span>
                                    <span class="text-sm font-semibold text-slate-600 line-through">${unit.price.list_price}</span>
                                    <span class="ml-2 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">-${unit.price.discount}</span>
                                </div>
                                <div class="text-right">
                                    <span class="block text-[11px] font-bold text-brand-primary uppercase">Precio Final:</span>
                                    <span class="text-lg sm:text-2xl font-extrabold text-brand-darkest">${unit.price.final_price || unit.price.list_price}</span>
                                </div>
                            ` : `
                                <div class="w-full flex items-center justify-between">
                                    <span class="text-xs font-bold text-brand-primary uppercase">Precio de Lista:</span>
                                    <span class="text-lg sm:text-2xl font-extrabold text-brand-darkest">${unit.price.list_price}</span>
                                </div>
                            `}
                        </div>

                        <!-- Financiamiento -->
                        ${unit.financing ? `
                            <div>
                                <h3 class="font-bold text-brand-darkest text-sm uppercase mb-3 flex items-center gap-2">
                                    <span class="material-symbols-outlined text-brand-primary text-lg">payments</span> Financiamiento:
                                </h3>
                                <div class="text-xs sm:text-sm text-slate-600 space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    ${unit.financing.delivery ? `<p><strong>Entrega:</strong> ${unit.financing.delivery}</p>` : ''}
                                    ${unit.financing.reservation ? `<p><strong>Apartado:</strong> ${unit.financing.reservation}</p>` : ''}
                                    ${unit.financing.down_payment ? `<p><strong>Enganche:</strong> ${unit.financing.down_payment}</p>` : ''}
                                    ${Array.isArray(unit.financing.payment_methods) && unit.financing.payment_methods.length > 0 ? `
                                        <p><strong>Métodos de pago:</strong></p>
                                        <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-200">
                                            ${unit.financing.payment_methods.map(pm => `<span class="bg-white px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-slate-700">${pm}</span>`).join('')}
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>

            <!-- Descripción de la Propiedad (description) -->
            ${Array.isArray(unit.description) && unit.description.length > 0 ? `
                <div class="mb-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <h3 class="font-bold text-brand-darkest text-sm uppercase mb-3 flex items-center gap-2">
                        <span class="material-symbols-outlined text-brand-primary text-lg">list_alt</span>
                        Descripción:
                    </h3>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${unit.description.map(feat => `
                            <li class="text-xs sm:text-sm text-slate-700 flex items-center gap-2">
                                <span class="material-symbols-outlined text-brand-primary text-base shrink-0">check_circle</span>
                                <span>${feat}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}

            <!-- Slider de Renders de la Propiedad (renders) -->
            ${Array.isArray(unit.renders) && unit.renders.length > 0 ? `
                <div class="mb-6 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    ${renderPropertyPhotographsSlider(
                        unit,
                        `single-render-${prop.id}-${resolvedType}-${unit.id}`,
                        unit.title,
                        '-mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full sm:rounded-xl border-y sm:border',
                        {
                            items: unit.renders,
                            sectionTitle: 'Renders:',
                            defaultLabel: 'Render',
                            icon: 'view_in_ar',
                            titleClass: 'font-bold text-brand-darkest text-sm uppercase flex items-center gap-2',
                            iconClass: 'text-brand-primary text-lg'
                        }
                    )}
                </div>
            ` : ''}
            
            <!-- Slider de Fotografías de la Propiedad (photographs) -->
            ${Array.isArray(unit.photographs) && unit.photographs.length > 0 ? `
                <div class="mb-6 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    ${renderPropertyPhotographsSlider(
                        unit,
                        `single-${prop.id}-${resolvedType}-${unit.id}`,
                        unit.title,
                        '-mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full sm:rounded-xl border-y sm:border',
                        {
                            titleClass: 'font-bold text-brand-darkest text-sm uppercase flex items-center gap-2',
                            iconClass: 'text-brand-primary text-lg'
                        }
                    )}
                </div>
            ` : ''}
            
            <!-- Video Recorrido (video_url) -->
            ${hasVideo ? `
                <div class="mb-6 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    <h3 class="font-bold text-brand-darkest text-sm uppercase mb-3 flex items-center gap-2">
                        <span class="material-symbols-outlined text-brand-primary text-lg">play_circle</span>
                        Video Recorrido:
                    </h3>
                    <div class="-mx-4 md:mx-0 w-[calc(100%+2rem)] md:w-full aspect-video rounded-none md:rounded-xl overflow-hidden bg-slate-900 shadow-inner relative">
                        <div id="${playerDivId}" class="w-full h-full" data-videoid="${videoId}"></div>
                    </div>
                </div>
            ` : ''}

            <!-- Debajo de description o video_url: Amenidades, Infraestructura y servicios, Ubicación estratégica y Ubicación -->
            <div class="space-y-6 mb-8">
                ${renderListBlock('Amenidades:', 'spa', prop.amenities)}
                ${renderListBlock('Infraestructura y Servicios:', 'manufacturing', prop.infrastructure)}
                ${renderListBlock('Ubicación Estratégica:', 'explore', prop.strategicLocation)}

                ${prop.mapUrl ? `
                    <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                        <h3 class="font-bold text-brand-darkest text-sm uppercase mb-3 flex items-center gap-2">
                            <span class="material-symbols-outlined text-brand-primary text-lg">map</span>
                            Ubicación:
                        </h3>
                        <div class="w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-slate-200">
                            <iframe
                                src="${prop.mapUrl}"
                                class="w-full h-full border-0"
                                allowfullscreen=""
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade"
                                title="Ubicación de ${prop.title}">
                            </iframe>
                        </div>
                    </div>
                ` : ''}
            </div>

            <!-- Botón de Cotizar y Agendar Visita hasta el final -->
            <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-md grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="${quoteUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-3.5 px-5 bg-[#1FAF54] hover:bg-[#199647] text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow-sm text-sm sm:text-base">
                    <span class="material-symbols-outlined text-lg">request_quote</span>
                    <span>Cotizar</span>
                </a>
                <a href="${visitUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-3.5 px-5 bg-brand-primary hover:bg-brand-dark text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow-sm text-sm sm:text-base">
                    <span class="material-symbols-outlined text-lg">event</span>
                    <span>Agendar visita</span>
                </a>
            </div>
        </div>
    `;

    // Inicializar reproductor de YouTube si existe video_url
    if (hasVideo && videoId) {
        const initPlayer = () => {
            if (window.YT && window.YT.Player) {
                new YT.Player(playerDivId, {
                    videoId: videoId,
                    playerVars: { rel: 0, modestbranding: 1 }
                });
            } else {
                setTimeout(initPlayer, 300);
            }
        };
        initPlayer();
    }
}

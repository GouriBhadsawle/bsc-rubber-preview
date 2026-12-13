document.addEventListener('DOMContentLoaded', () => {
    renderSharedHeader();
    renderSharedFooter();
    initMobileMenu();
    prefillRFQFromURL();
});

function renderSharedHeader() {
    const headerPlaceholder = document.getElementById('site-header');
    if (!headerPlaceholder) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = [
        { name: 'Home', url: 'index.html' },
        { name: 'About Us', url: 'about.html' },
        { name: 'Products', url: 'products.html' },
        { name: 'Materials', url: 'materials.html' },
        { name: 'Quality & Lab', url: 'quality.html' },
        { name: 'Industries', url: 'industries.html' },
        { name: 'Customers', url: 'customers.html' }
    ];

    const desktopLinks = navItems.map(item => {
        const isActive = currentPage === item.url;
        const activeClass = isActive
            ? 'text-[#B91C1C] font-extrabold border-b-2 border-[#B91C1C] pb-1'
            : 'text-slate-700 hover:text-[#0F294A]';
        return `<a href="${item.url}" class="${activeClass} transition text-xs xl:text-sm font-bold tracking-wide whitespace-nowrap">${item.name}</a>`;
    }).join('');

    const mobileLinks = navItems.map(item => {
        const isActive = currentPage === item.url;
        const activeClass = isActive
            ? 'text-[#B91C1C] font-extrabold bg-red-50 px-3 rounded-lg'
            : 'text-slate-700 font-semibold px-3';
        return `<a href="${item.url}" class="block py-2 ${activeClass}">${item.name}</a>`;
    }).join('');

    headerPlaceholder.innerHTML = `
    <!-- Top Architectural Cap (Same max-w-7xl Rail as Body & Footer) -->
    <div class="pt-3 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div class="max-w-7xl mx-auto bg-[#0F294A] text-slate-200 text-[11px] py-2 px-6 rounded-t-2xl flex justify-between items-center font-medium border-x border-t border-[#0F294A]">
            <div class="flex items-center space-x-6">
                <span><i class="fa-solid fa-location-dot text-red-400 mr-1.5"></i>E 70/35, Waluj MIDC, Chhatrapati Sambhajinagar (Aurangabad), MH 431136</span>
                <span><i class="fa-solid fa-envelope text-red-400 mr-1.5"></i>qms@bscrubber.co.in</span>
            </div>
            <div class="flex items-center space-x-3">
                <span class="bg-white/10 text-amber-300 px-2.5 py-0.5 rounded border border-amber-400/30 font-bold">IATF 16949 &amp; ISO 9001 Certified</span>
            </div>
        </div>
    </div>

    <!-- Sticky Navbar Locked to Same max-w-7xl Architectural Rail -->
    <header class="sticky top-0 z-40 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto bg-white/95 backdrop-blur-md border-x border-b border-slate-200 px-5 sm:px-6 h-20 flex items-center justify-between gap-3 rounded-t-2xl md:rounded-t-none shadow-2xs">
            <a href="index.html" class="flex items-center space-x-2.5 shrink-0">
                <img src="assets/images/logo.png" alt="BSC Rubber Industries Logo" class="h-11 w-auto object-contain">
                <div>
                    <span class="text-sm lg:text-base font-extrabold tracking-tight block leading-none text-[#0F294A]">BSC RUBBER INDUSTRIES</span>
                    <span class="text-[10px] text-[#B91C1C] font-bold tracking-wider uppercase mt-1 block">Precision Elastomer &amp; Rubber OEM</span>
                </div>
            </a>

            <nav class="hidden md:flex items-center space-x-3 lg:space-x-5">
                ${desktopLinks}
                <a href="contact.html" class="bg-[#B91C1C] hover:bg-[#991B1B] text-white px-4 py-2.5 rounded-tl-xl rounded-br-xl font-bold text-xs shadow-2xs transition whitespace-nowrap">
                    Request a Quote
                </a>
            </nav>

            <button id="menu-btn" class="md:hidden text-xl text-slate-700 bg-slate-100 p-2.5 rounded-xl border border-slate-200">
                <i class="fa-solid fa-bars"></i>
            </button>
        </div>

        <div id="mobile-menu" class="hidden md:hidden max-w-7xl mx-auto bg-white px-5 pt-3 pb-6 space-y-2 border-x border-b border-slate-200 shadow-xl">
            ${mobileLinks}
            <a href="contact.html" class="block bg-[#B91C1C] text-center py-3 rounded-xl font-bold text-white shadow-md mt-3">Request a Quote</a>
        </div>
    </header>
    `;
}

function renderSharedFooter() {
    const footerPlaceholder = document.getElementById('site-footer');
    if (!footerPlaceholder) return;

    footerPlaceholder.innerHTML = `
    <!-- Bottom Architectural Cap (Flush with Body's border-x border-slate-200) -->
    <div class="px-4 sm:px-6 lg:px-8 pb-6">
        <footer class="max-w-7xl mx-auto bg-[#0F294A] text-slate-300 pt-11 pb-7 px-6 sm:px-8 rounded-b-2xl border-x border-b border-[#0F294A]">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-700/70">
                <div class="lg:col-span-4">
                    <div class="flex items-center space-x-3 mb-4">
                        <img src="assets/images/logo.png" alt="BSC Rubber Industries Logo" class="h-10 w-auto object-contain bg-white rounded-lg p-1">
                        <span class="text-lg font-extrabold text-white">BSC RUBBER INDUSTRIES</span>
                    </div>
                    <p class="text-slate-300 text-xs leading-relaxed text-justified mb-4">
                        IATF 16949 &amp; ISO 9001 certified manufacturer of precision rubber, plastic, TPE, and rubber-to-metal bonded components across 3 units (29,500 sq. ft.) in Chhatrapati Sambhajinagar.
                    </p>
                    <span class="inline-block bg-white/10 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-400/30">
                        380+ Active Mold Profiles | ₹30 Cr Turnover
                    </span>
                </div>

                <div class="lg:col-span-4">
                    <h4 class="text-xs font-extrabold text-white uppercase tracking-wider mb-4 border-b border-slate-700/70 pb-2">Quick Navigation</h4>
                    <div class="grid grid-cols-2 gap-2.5 text-xs font-medium">
                        <a href="index.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Home</a>
                        <a href="materials.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Materials Guide</a>
                        <a href="about.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>About &amp; Leadership</a>
                        <a href="quality.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Quality &amp; Lab</a>
                        <a href="products.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Products (380+)</a>
                        <a href="customers.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Customers &amp; Awards</a>
                        <a href="industries.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Industries Served</a>
                        <a href="contact.html" class="hover:text-white transition"><i class="fa-solid fa-angle-right text-red-400 mr-1.5"></i>Request a Quote</a>
                    </div>
                </div>

                <div class="lg:col-span-4">
                    <h4 class="text-xs font-extrabold text-white uppercase tracking-wider mb-4 border-b border-slate-700/70 pb-2">Headquarters &amp; Contact</h4>
                    <div class="space-y-2.5 text-xs text-slate-200">
                        <p class="flex items-start gap-2.5"><i class="fa-solid fa-location-dot text-red-400 mt-0.5"></i> E 70/35, Waluj MIDC, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431136, India</p>
                        <p class="flex items-center gap-2.5"><i class="fa-solid fa-phone text-red-400"></i> Phone &amp; WhatsApp: +91 9175924404</p>
                        <p class="flex items-center gap-2.5"><i class="fa-brands fa-whatsapp text-emerald-400"></i> <a href="https://wa.me/919175924404?text=Hello%20BSC%20Rubber%20Industries,%20I%20would%20like%20to%20request%20a%20quote." target="_blank" class="hover:text-emerald-300 underline">WhatsApp Direct Chat</a></p>
                        <p class="flex items-center gap-2.5"><i class="fa-solid fa-envelope text-red-400"></i> qms@bscrubber.co.in</p>
                    </div>
                </div>
            </div>

            <div class="pt-5 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2">
                <p>&copy; 2026 BSC Rubber Industries. All Rights Reserved.</p>
                <p>Waluj MIDC, Chhatrapati Sambhajinagar, Maharashtra</p>
            </div>
        </footer>
    </div>

    <a href="https://wa.me/919175924404?text=Hello%20BSC%20Rubber%20Industries,%20I%20would%20like%20to%20request%20a%20quote." target="_blank" class="whatsapp-float" title="Chat on WhatsApp (+91 9175924404)">
        <i class="fa-brands fa-whatsapp"></i>
    </a>
    `;
}

function initMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

function prefillRFQFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productParam = urlParams.get('product');
    const productInput = document.getElementById('rfq-product');
    if (productParam && productInput) {
        productInput.value = decodeURIComponent(productParam);
    }
}
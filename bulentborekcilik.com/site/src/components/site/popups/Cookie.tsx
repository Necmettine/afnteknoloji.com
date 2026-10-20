/**
 * Port of ui/popups/cookie.blade.php: the prototype's first cookie banner + modal with its own
 * inline script and keyframes. The old layout never mounted it (cookie-banner.blade.php replaced
 * it), so neither does AppShell; kept for parity. The view has no Blade logic, so its markup,
 * script and style are printed as written.
 */
const MARKUP = `<!-- Banner (Sol Alt - İlk Gösterim) -->
<div data-cookie-banner class="cookie-banner animate-slide-up fixed bottom-4 right-4 z-50 max-w-sm">
    <div class="rounded-lg border border-gray-200 bg-white shadow-lg">
        <div class="p-6">
            <div class="flex gap-4">
                <div class="mt-0.5">
                    <svg
                        class="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div class="flex-1 space-y-4">
                    <div class="space-y-2">
                        <h3 class="text-sm font-semibold text-gray-900">Çerez Tercihleriniz</h3>
                        <p class="text-sm text-gray-600">
                            Deneyiminizi iyileştirmek için çerezler kullanıyoruz. Tercihlerinizi seçebilirsiniz.
                        </p>
                    </div>

                    <div class="flex flex-col gap-2">
                        <button data-cookie-accept class="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                            Tümünü Kabul Et
                        </button>

                        <div class="flex gap-2">
                            <button data-cookie-reject class="flex-1 rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200">
                                Reddet
                            </button>

                            <button data-cookie-customize class="flex-1 rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200">
                                Özelleştir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Modal Backdrop -->
<div data-cookie-modal-backdrop class="fixed inset-0 z-50 hidden bg-black/50 backdrop-blur-sm">
    <!-- Modal -->
    <div data-cookie-modal class="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gray-200 bg-white shadow-xl">
        <!-- Modal Header -->
        <div class="flex items-center justify-between border-b border-gray-200 p-4">
            <div class="flex items-center gap-4">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                    <svg
                        class="h-5 w-5 text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                <div>
                    <h2 class="text-lg font-semibold text-gray-900">Çerez Tercihlerini Özelleştir</h2>
                    <p class="mt-1 text-sm text-gray-600">Çerez kategorilerini ayrı ayrı yönetebilirsiniz</p>
                </div>
            </div>
            <button data-cookie-modal-close class="text-gray-400 transition-colors hover:text-gray-600">
                <svg
                    class="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <!-- Modal Content -->
        <div class="max-h-96 space-y-4 overflow-y-auto p-4">
            <!-- Zorunlu Çerezler -->
            <div class="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div class="flex items-start justify-between space-x-4">
                    <div class="flex-1 space-y-2">
                        <div class="flex items-center gap-2">
                            <h3 class="text-sm font-semibold text-gray-900">Zorunlu Çerezler</h3>
                            <span class="inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-800">Her Zaman Aktif</span>
                        </div>
                        <p class="text-sm text-gray-600">
                            Bu çerezler web sitesinin düzgün çalışması için gereklidir ve devre dışı bırakılamaz.
                        </p>
                    </div>
                    <div class="flex items-center">
                        <input
                            type="checkbox"
                            checked
                            disabled
                            class="h-4 w-4 cursor-not-allowed rounded border-gray-300 bg-gray-100 text-blue-600 opacity-50"
                        >
                    </div>
                </div>
            </div>

            <!-- Analitik Çerezler -->
            <div data-cookie-analytics class="rounded-lg border border-gray-200 bg-white p-4">
                <div class="flex items-start justify-between space-x-4">
                    <div class="flex-1 space-y-2">
                        <h3 class="text-sm font-semibold text-gray-900">Analitik Çerezler</h3>
                        <p class="text-sm text-gray-600">
                            Bu çerezler, ziyaretçilerin web sitesini nasıl kullandığını anlamamıza yardımcı olur.
                        </p>
                        <p class="text-xs text-gray-500">
                            <strong>Kullanılan Servisler:</strong> Google Analytics
                        </p>
                    </div>
                    <div class="flex items-center">
                        <button type="button" data-cookie-analytics-toggle class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            <span data-cookie-analytics-thumb class="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition-transform"></span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Pazarlama Çerezleri -->
            <div data-cookie-marketing class="rounded-lg border border-gray-200 bg-white p-4">
                <div class="flex items-start justify-between space-x-4">
                    <div class="flex-1 space-y-2">
                        <h3 class="text-sm font-semibold text-gray-900">Pazarlama Çerezleri</h3>
                        <p class="text-sm text-gray-600">
                            Bu çerezler, size özelleştirilmiş reklamlar göstermek ve pazarlama kampanyalarımızın etkinliğini ölçmek için kullanılır.
                        </p>
                        <p class="text-xs text-gray-500">
                            <strong>Kullanılan Servisler:</strong> Google Ads, Facebook Pixel
                        </p>
                    </div>
                    <div class="flex items-center">
                        <button type="button" data-cookie-marketing-toggle class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            <span data-cookie-marketing-thumb class="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition-transform"></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bilgilendirme -->
        <div class="px-6 pb-4">
            <p class="text-center text-xs text-gray-500">
                Daha fazla bilgi için
                <a href="/privacy-policy" target="_blank" class="text-blue-600 underline hover:text-blue-800">Gizlilik Politikası</a>
                ve
                <a href="/cookie-policy" target="_blank" class="text-blue-600 underline hover:text-blue-800">Çerez Politikası</a>
                sayfalarını inceleyebilirsiniz.
            </p>
        </div>

        <!-- Modal Footer -->
        <div class="flex flex-col-reverse gap-2 border-t border-gray-200 p-6 sm:flex-row sm:justify-end">
            <button data-cookie-reject-all class="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                Tümünü Reddet
            </button>
            <button data-cookie-accept-all class="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                Tümünü Kabul Et
            </button>
            <button data-cookie-save-preferences class="rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                Kaydet ve Kapat
            </button>
        </div>
    </div>
</div>

<button onclick="openModal()">
    Open Cookie Banner
</button>

<script>
    // Google Consent Mode varsayılan ayarları
    window.dataLayer = window.dataLayer || [];

    function gtag() {
        dataLayer.push(arguments);
    }

    gtag('consent', 'default', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied',
        'functionality_storage': 'denied',
        'personalization_storage': 'denied',
        'security_storage': 'granted',
        'wait_for_update': 500
    });

    // Sayfa yüklendiğinde mevcut consent'i kontrol et ve uygula
    const consent = getConsent();
    if (consent) {
        applyConsent(consent);
        document.querySelector('[data-cookie-banner]').style.display = 'none';
    }

    const banner = document.querySelector('[data-cookie-banner]');
    const acceptButton = document.querySelector('[data-cookie-accept]');
    const rejectButton = document.querySelector('[data-cookie-reject]');
    const customizeButton = document.querySelector('[data-cookie-customize]');
    const modalBackdrop = document.querySelector('[data-cookie-modal-backdrop]');
    const modal = document.querySelector('[data-cookie-modal]');
    const modalCloseButton = document.querySelector('[data-cookie-modal-close]');
    const savePreferencesButton = document.querySelector('[data-cookie-save-preferences]');
    const acceptAllButton = document.querySelector('[data-cookie-accept-all]');
    const rejectAllButton = document.querySelector('[data-cookie-reject-all]');

    // Toggle butonları için state
    let analyticsEnabled = false;
    let marketingEnabled = false;

    const analyticsToggle = document.querySelector('[data-cookie-analytics-toggle]');
    const analyticsThumb = document.querySelector('[data-cookie-analytics-thumb]');
    const marketingToggle = document.querySelector('[data-cookie-marketing-toggle]');
    const marketingThumb = document.querySelector('[data-cookie-marketing-thumb]');

    // Analitik toggle
    analyticsToggle.addEventListener('click', () => {
        analyticsEnabled = !analyticsEnabled;
        updateToggleState(analyticsToggle, analyticsThumb, analyticsEnabled);
    });

    // Pazarlama toggle
    marketingToggle.addEventListener('click', () => {
        marketingEnabled = !marketingEnabled;
        updateToggleState(marketingToggle, marketingThumb, marketingEnabled);
    });

    function updateToggleState(toggle, thumb, enabled) {
        if (enabled) {
            toggle.classList.remove('bg-gray-200');
            toggle.classList.add('bg-blue-600');
            thumb.classList.remove('translate-x-1');
            thumb.classList.add('translate-x-6');
        } else {
            toggle.classList.remove('bg-blue-600');
            toggle.classList.add('bg-gray-200');
            thumb.classList.remove('translate-x-6');
            thumb.classList.add('translate-x-1');
        }
    }

    function hideBanner() {
        banner.classList.remove('animate-slide-up');
        banner.classList.add('animate-slide-down');
        setTimeout(() => {
            banner.style.display = 'none';
        }, 200);
    }

    function openModal() {
        modalBackdrop.classList.remove('hidden');
        const currentConsent = getConsent();
        if (currentConsent) {
            analyticsEnabled = currentConsent.analytics;
            marketingEnabled = currentConsent.marketing;
            updateToggleState(analyticsToggle, analyticsThumb, analyticsEnabled);
            updateToggleState(marketingToggle, marketingThumb, marketingEnabled);
        }
    }

    function closeModal() {
        modalBackdrop.classList.add('hidden');
    }

    customizeButton.addEventListener('click', () => {
        openModal();
    });

    modalCloseButton.addEventListener('click', () => {
        closeModal();
    });

    savePreferencesButton.addEventListener('click', () => {
        const consentData = {
            analytics: analyticsEnabled,
            marketing: marketingEnabled,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('cookie_consent', JSON.stringify(consentData));
        applyConsent(consentData);
        closeModal();
        hideBanner();
    });

    acceptAllButton.addEventListener('click', () => {
        analyticsEnabled = true;
        marketingEnabled = true;
        updateToggleState(analyticsToggle, analyticsThumb, true);
        updateToggleState(marketingToggle, marketingThumb, true);

        const consentData = {
            analytics: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('cookie_consent', JSON.stringify(consentData));
        applyConsent(consentData);
        closeModal();
        hideBanner();
    });

    rejectAllButton.addEventListener('click', () => {
        analyticsEnabled = false;
        marketingEnabled = false;
        updateToggleState(analyticsToggle, analyticsThumb, false);
        updateToggleState(marketingToggle, marketingThumb, false);

        const consentData = {
            analytics: false,
            marketing: false,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('cookie_consent', JSON.stringify(consentData));
        applyConsent(consentData);
        closeModal();
        hideBanner();
    });

    rejectButton.addEventListener('click', () => {
        const consentData = {
            analytics: false,
            marketing: false,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('cookie_consent', JSON.stringify(consentData));
        applyConsent(consentData);
        hideBanner();
    });

    acceptButton.addEventListener('click', () => {
        const consentData = {
            analytics: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('cookie_consent', JSON.stringify(consentData));
        applyConsent(consentData);
        hideBanner();
    });

    function getConsent() {
        try {
            const consent = localStorage.getItem('cookie_consent');
            if (consent) {
                const parsed = JSON.parse(consent);
                const timestamp = new Date(parsed.timestamp);
                const now = new Date();
                const diffMonths = (now - timestamp) / (1000 * 60 * 60 * 24 * 30);

                if (diffMonths > 12) {
                    localStorage.removeItem('cookie_consent');
                    return null;
                }

                return {
                    analytics: parsed.analytics,
                    marketing: parsed.marketing
                };
            }
        } catch (e) {
            console.error('Cookie consent okuma hatası:', e);
        }
        return null;
    }

    function applyConsent(consent) {
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'update', {
                'ad_storage': consent.marketing ? 'granted' : 'denied',
                'ad_user_data': consent.marketing ? 'granted' : 'denied',
                'ad_personalization': consent.marketing ? 'granted' : 'denied',
                'analytics_storage': consent.analytics ? 'granted' : 'denied',
                'functionality_storage': 'granted',
                'personalization_storage': consent.marketing ? 'granted' : 'denied',
                'security_storage': 'granted'
            });

            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                'event': 'cookie_consent_update',
                'consent_analytics': consent.analytics,
                'consent_marketing': consent.marketing
            });
        }
    }
</script>

<style>
    @keyframes slide-up {
        0% {
            transform: translateY(125%);
            opacity: 0;
        }

        100% {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes slide-down {
        0% {
            transform: translateY(0);
            opacity: 1;
        }

        100% {
            transform: translateY(125%);
            opacity: 0;
        }
    }

    .animate-slide-up {
        animation: slide-up 0.3s ease-out;
    }

    .animate-slide-down {
        animation: slide-down 0.2s ease-in;
    }
</style>
`

export function Cookie() {
  return <div className="contents" dangerouslySetInnerHTML={{ __html: MARKUP }} />
}

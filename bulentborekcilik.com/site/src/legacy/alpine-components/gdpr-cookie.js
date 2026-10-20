Alpine.data('cookieConsent', () => ({
    showBanner: false,
    showSettings: false,
    preferences: {
        analytics: false,
        marketing: false
    },

    init() {
        // Sayfa yüklendiğinde consent durumunu kontrol et
        const consent = this.getConsent();

        if (!consent) {
            // Hiç tercih yapılmamışsa banner'ı sayfa oturduktan biraz sonra
            // aşağıdan yukarı süzülerek göster; anasayfada masaüstü intro'su
            // (preloader) sürüyorsa onun bitmesini de bekle.
            const settled = new Promise((resolve) => setTimeout(resolve, 2500));

            Promise.all([settled, this.homeIntroDone()]).then(() => {
                this.showBanner = true;
            });
        } else {
            // Var olan tercihleri uygula
            this.preferences = consent;
            this.applyConsent(consent);
        }
    },

    // Anasayfanın intro'su bitince (intro-script, `home-intro:done`) çözülür; intro'suz
    // sayfalarda hemen. Intro bir hatayla hiç bitmezse banner yine de gelsin.
    homeIntroDone() {
        return new Promise((resolve) => {
            // intro-script 1280px ve altında intro'yu atlar: orada banner eskisi gibi 2,5 sn'de gelir.
            if (!document.querySelector('.hero-preloader') || window.innerWidth <= 1024 || window.homeIntroDone) {
                resolve();

                return;
            }

            window.addEventListener('home-intro:done', () => setTimeout(resolve, 600), { once: true });
            setTimeout(resolve, 15000);
        });
    },

    openSettings() {
        // Mevcut tercihleri yükle
        const consent = this.getConsent();
        if (consent) {
            this.preferences = consent;
        }
        this.showBanner = true;
        this.showSettings = true;
    },

    toggleSettings() {
        if (!this.showSettings) {
            const consent = this.getConsent();
            if (consent) {
                this.preferences = consent;
            }
        }
        this.showSettings = !this.showSettings;
    },

    acceptAll() {
        this.preferences = {
            analytics: true,
            marketing: true
        };
        this.saveAndClose();
    },

    rejectAll() {
        this.preferences = {
            analytics: false,
            marketing: false
        };
        this.saveAndClose();
    },

    savePreferences() {
        this.saveAndClose();
    },

    saveAndClose() {
        // LocalStorage'a kaydet
        localStorage.setItem('cookie_consent', JSON.stringify({
            ...this.preferences,
            timestamp: new Date().toISOString()
        }));

        // GTM'e bildir
        this.applyConsent(this.preferences);

        // Banner'ı (ve içindeki ayar bölümünü) kapat
        this.showBanner = false;
        this.showSettings = false;
    },

    getConsent() {
        const consent = localStorage.getItem('cookie_consent');
        if (consent) {
            const parsed = JSON.parse(consent);
            // 12 ay sonra yeniden sor (GDPR önerisi)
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
        return null;
    },

    applyConsent(consent) {
        // GTM Consent Mode v2 güncelleme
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

            // DataLayer'a event push (opsiyonel - tracking için)
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                'event': 'cookie_consent_update',
                'consent_analytics': consent.analytics,
                'consent_marketing': consent.marketing
            });
        }
    }
}));

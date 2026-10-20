/**
 * The catalogue picker.
 *
 * The book is DearFlip, which lives in `public/assets/dflip` rather than in the bundle: a
 * licensed drop-in bringing its own jQuery, PDF reader and 3D renderer. None of it is
 * loaded with the page -- only once a visitor picks a catalogue -- so a page whose
 * catalogue nobody opens pays nothing for it.
 *
 * DearFlip opens the book in its own lightbox: it owns the centring, the controls and the
 * closing, which is why there is no window of ours around it. The cards show cover images
 * an editor uploads, so the picker itself never reads a PDF.
 */
const DFLIP_BASE = "/assets/dflip/";

const lockScroll = (locked) => {
    document.body.style.overflow = locked ? "hidden" : "";

    if (typeof window.smoother !== "undefined" && window.smoother) {
        locked ? window.smoother.stop() : window.smoother.start();
    }
};

const loadStyle = (href) =>
    new Promise((resolve, reject) => {
        if (document.querySelector(`link[href="${href}"]`)) {
            resolve();

            return;
        }

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.onload = resolve;
        link.onerror = () => reject(new Error(`could not load ${href}`));
        document.head.appendChild(link);
    });

const loadScript = (src) =>
    new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);

        if (existing) {
            existing.dataset.loaded ? resolve() : existing.addEventListener("load", resolve, { once: true });

            return;
        }

        const script = document.createElement("script");
        script.src = src;
        script.onload = () => {
            script.dataset.loaded = "true";
            resolve();
        };
        script.onerror = () => reject(new Error(`could not load ${src}`));
        document.head.appendChild(script);
    });

Alpine.data("catalogFlipbook", (catalogs = []) => ({
    catalogs,
    pickerOpen: false,
    loading: false,

    openPicker() {
        this.pickerOpen = true;
        lockScroll(true);
    },

    closePicker() {
        this.pickerOpen = false;
        lockScroll(false);
    },

    /** DearFlip and what it needs, fetched once and kept for the rest of the visit. */
    async library() {
        if (window.DFLIP) {
            return;
        }

        // How DearFlip finds its own images, sounds and workers.
        window.dFlipLocation = DFLIP_BASE;

        await Promise.all([
            loadStyle(`${DFLIP_BASE}css/dflip.min.css`),
            loadStyle(`${DFLIP_BASE}css/themify-icons.min.css`),
        ]);

        if (!window.jQuery) {
            await loadScript(`${DFLIP_BASE}js/libs/jquery.min.js`);
        }

        await loadScript(`${DFLIP_BASE}js/dflip.min.js`);
    },

    async openBook(index) {
        const url = this.catalogs[index]?.url;
        const trigger = this.$root.querySelector(`[data-catalog-trigger="${index}"]`);

        if (!url || !trigger) {
            return;
        }

        this.pickerOpen = false;
        this.loading = true;

        // DearFlip locks the page itself once its lightbox is up.
        lockScroll(false);

        try {
            await this.library();

            // DearFlip listens for clicks on its own trigger elements, and opens the lightbox
            // from the attributes they carry.
            trigger.click();
        } catch (error) {
            console.warn("[catalog] could not open", error);

            // It is still a PDF: hand it over rather than leaving a dead button.
            window.open(url, "_blank");
        }

        this.loading = false;
    },
}));

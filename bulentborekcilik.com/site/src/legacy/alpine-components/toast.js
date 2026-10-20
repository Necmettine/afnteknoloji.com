Alpine.data("toastNotifications", () => ({
    maxToasts: 3,
    toasts: [],
    timers: {},

    init() {
        this.listen("form.success", "success");
        this.listen("form.error", "error");
    },

    listen(eventName, type) {
        window.addEventListener(eventName, (event) => {
            this.pushToast({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                type,
                title: event.detail?.title ?? this.defaultTitle(type),
                message: event.detail?.message ?? "",
                closeLabel: event.detail?.closeLabel ?? "Kapat",
                duration: Number(event.detail?.duration ?? 5000),
            });
        });
    },

    defaultTitle(type) {
        return type === "success" ? "Başarılı" : "Bir hata oluştu";
    },

    pushToast(toast) {
        this.toasts.unshift(toast);
        this.startTimer(toast);

        if (this.toasts.length <= this.maxToasts) {
            return;
        }

        const droppedToast = this.toasts[this.toasts.length - 1];

        if (droppedToast) {
            this.clearTimer(droppedToast.id);
        }

        this.toasts = this.toasts.slice(0, this.maxToasts);
    },

    startTimer(toast) {
        this.clearTimer(toast.id);

        if (toast.duration <= 0) {
            return;
        }

        this.timers[toast.id] = setTimeout(() => {
            this.removeToast(toast.id);
        }, toast.duration);
    },

    clearTimer(id) {
        if (!this.timers[id]) {
            return;
        }

        clearTimeout(this.timers[id]);
        delete this.timers[id];
    },

    removeToast(id) {
        this.clearTimer(id);
        this.toasts = this.toasts.filter((toast) => toast.id !== id);
    },
}));

/**
 * The list behind a select, with a search box (from bulent-bakery).
 *
 * The real `<select>` stays in the page, hidden: it is what Livewire binds to, what a form
 * posts, and what a screen reader reads. This only draws the list and writes the choice
 * back into it, so nothing breaks when the script does not run -- the native control is
 * simply shown instead.
 *
 * Its options are read from that select rather than passed in, which is what keeps a
 * dependent list (districts of a province) correct: Livewire replaces the options, and the
 * observer below picks them up.
 */
/**
 * A label or a query as the search compares it: lower case, and the Turkish letters folded to
 * their plain forms, so "kucukcekmece" finds "Küçükçekmece" -- people often type without them.
 */
const searchKey = (value) =>
    String(value ?? "")
        .trim()
        .toLocaleLowerCase("tr")
        .replace(/[çğıöşüâîû]/g, (letter) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" })[letter]);

Alpine.data("searchableSelect", () => ({
    open: false,
    query: "",
    options: [],
    value: "",
    highlighted: 0,

    /**
     * The native select. Also looked up in the component's own element: when Livewire adds a
     * select back into the page (the franchising form's province, once the country is Turkey
     * again), Alpine starts this component before the child's `x-ref` is registered.
     */
    get field() {
        return this.$refs.field ?? this.$root.querySelector("select");
    },

    init() {
        const field = this.field;

        if (!field) {
            return;
        }

        this.sync();

        // The highlighted row is an index into the filtered list; a new query is a new list, so
        // Enter picks its first match instead of a row that no longer exists.
        this.$watch("query", () => (this.highlighted = 0));

        // Livewire writes the bound value into the select after this runs, and without an event.
        this.$nextTick(() => this.sync());

        // Livewire re-renders the options and the selected value; both live on the select.
        this.observer = new MutationObserver(() => this.sync());
        this.observer.observe(field, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["value", "disabled"],
        });

        field.addEventListener("change", () => this.sync());

        // A value the server changes (a district dropped with its province) reaches the select
        // without an event too, so the bound property itself is watched.
        const model = [...field.attributes].find((attribute) => attribute.name.startsWith("wire:model"))?.value;

        if (model && this.$wire?.$watch) {
            this.unwatch = this.$wire.$watch(model, () => this.$nextTick(() => this.sync()));
        }
    },

    destroy() {
        this.observer?.disconnect();
        this.unwatch?.();
    },

    sync() {
        const field = this.field;

        if (!field) {
            return;
        }

        this.options = [...field.options]
            .filter((option) => option.value !== "")
            .map((option) => ({ value: option.value, label: option.text }));

        this.value = field.value;

        // A list that changed under an open panel is a different list.
        if (this.open && this.filtered.length === 0) {
            this.query = "";
        }
    },

    get disabled() {
        return this.field?.disabled ?? false;
    },

    get selectedLabel() {
        return this.options.find((option) => option.value === this.value)?.label ?? "";
    },

    get filtered() {
        const query = searchKey(this.query);

        if (query === "") {
            return this.options;
        }

        return this.options.filter((option) => searchKey(option.label).includes(query));
    },

    toggle() {
        this.open ? this.close() : this.show();
    },

    show() {
        if (this.disabled) {
            return;
        }

        this.open = true;
        this.query = "";
        this.highlighted = Math.max(0, this.filtered.findIndex((option) => option.value === this.value));

        this.$nextTick(() => this.$refs.search?.focus());
    },

    close() {
        if (!this.open) {
            return;
        }

        this.open = false;
        this.$refs.trigger?.focus();
    },

    choose(option) {
        const field = this.field;

        if (!field) {
            return;
        }

        field.value = option.value;

        // Both, so Livewire's binding and a plain listener each hear the change.
        field.dispatchEvent(new Event("input", { bubbles: true }));
        field.dispatchEvent(new Event("change", { bubbles: true }));

        this.value = option.value;
        this.close();
    },

    move(step) {
        if (!this.open) {
            this.show();

            return;
        }

        const last = this.filtered.length - 1;

        if (last < 0) {
            return;
        }

        this.highlighted = Math.min(Math.max(this.highlighted + step, 0), last);

        this.$nextTick(() => {
            this.$refs.list?.querySelector('[data-highlighted="true"]')?.scrollIntoView({ block: "nearest" });
        });
    },

    chooseHighlighted() {
        const option = this.filtered[this.highlighted];

        if (option) {
            this.choose(option);
        }
    },
}));

// Status Badge Component
// Template ID: tpl-badge
Vue.component('status-badge', {
    template: '#tpl-badge',
    props: {
        qty: { type: Number, required: true },
        safety: { type: Number, required: true },
        catatan: { type: String, default: '' }
    },
    data() {
        return { showTooltip: false };
    },
    computed: {
        badgeClass() {
            return this.qty === 0 ? 'kosong' : (this.qty < this.safety ? 'menipis' : 'aman');
        },
        badgeText() {
            return this.qty === 0 ? 'Kosong' : (this.qty < this.safety ? 'Menipis' : 'Aman');
        },
        badgeIconName() {
            // Return Lucide icon name instead of emoji
            if (this.qty === 0) return 'circle-x';
            if (this.qty < this.safety) return 'alert-circle';
            return 'check-circle';
        }
    },
    updated() {
        // Re-init Lucide icons when component updates
        this.$nextTick(() => {
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    }
});

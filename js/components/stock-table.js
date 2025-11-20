// Stock Table Component - ba-stock-table
// Template ID: tpl-stock
Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: {
        stokData: { type: Array, required: true },
        upbjjList: { type: Array, required: true },
        kategoriList: { type: Array, required: true }
    },
    data() {
        return {
            filters: { upbjj: '', kategori: '', lowStockOnly: false },
            sortBy: 'judul',
            sortOrder: 'asc',
            showForm: false,
            editMode: false,
            showDeleteConfirm: false,
            deleteTarget: null,
            formData: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
            errors: {}
        };
    },
    computed: {
        availableKategori() {
            if (!this.filters.upbjj) return this.kategoriList;
            const filtered = this.stokData.filter(item => item.upbjj === this.filters.upbjj).map(item => item.kategori);
            return [...new Set(filtered)];
        },
        filteredStok() {
            let result = this.stokData;
            if (this.filters.upbjj) result = result.filter(item => item.upbjj === this.filters.upbjj);
            if (this.filters.kategori) result = result.filter(item => item.kategori === this.filters.kategori);
            if (this.filters.lowStockOnly) result = result.filter(item => item.qty < item.safety || item.qty === 0);
            return result;
        },
        sortedStok() {
            const sorted = [...this.filteredStok];
            sorted.sort((a, b) => {
                let valA = a[this.sortBy];
                let valB = b[this.sortBy];
                if (typeof valA === 'string') { valA = valA.toLowerCase(); valB = valB.toLowerCase(); }
                return this.sortOrder === 'asc' ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
            });
            return sorted;
        }
    },
    watch: {
        'filters.upbjj'(newVal, oldVal) {
            if (newVal !== oldVal) { this.filters.kategori = ''; console.log('UPBJJ changed, kategori reset'); }
        },
        'filters.lowStockOnly'(newVal) {
            if (newVal) console.log(`Low stock filter: ${this.filteredStok.length} items`);
        }
    },
    methods: {
        resetFilters() {
            this.filters = { upbjj: '', kategori: '', lowStockOnly: false };
            this.sortBy = 'judul'; this.sortOrder = 'asc';
        },
        openCreateForm() {
            this.editMode = false;
            this.formData = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
            this.errors = {}; this.showForm = true;
        },
        openEditForm(item) {
            this.editMode = true; this.formData = { ...item }; this.errors = {}; this.showForm = true;
        },
        closeForm() {
            this.showForm = false;
            this.formData = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
            this.errors = {};
        },
        validateForm() {
            this.errors = {};
            if (!this.formData.kode) this.errors.kode = 'Kode MK wajib';
            if (!this.formData.judul) this.errors.judul = 'Nama wajib';
            if (this.formData.harga < 0) this.errors.harga = 'Harga tidak boleh negatif';
            return Object.keys(this.errors).length === 0;
        },
        saveForm() {
            if (!this.validateForm()) return;
            if (this.editMode) {
                const index = this.stokData.findIndex(item => item.kode === this.formData.kode);
                if (index !== -1) this.$set(this.stokData, index, { ...this.formData });
            } else {
                this.stokData.push({ ...this.formData });
            }
            this.closeForm();
        },
        confirmDelete(item) { this.deleteTarget = item; this.showDeleteConfirm = true; },
        cancelDelete() { this.deleteTarget = null; this.showDeleteConfirm = false; },
        executeDelete() {
            if (this.deleteTarget) {
                const index = this.stokData.findIndex(item => item.kode === this.deleteTarget.kode);
                if (index !== -1) this.stokData.splice(index, 1);
            }
            this.cancelDelete();
        }
    }
});

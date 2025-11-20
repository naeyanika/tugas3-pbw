// Vue Root Application Instance
// Global Filters
Vue.filter('currency', function (value) {
    if (!value) return 'Rp 0';
    return 'Rp ' + value.toLocaleString('id-ID');
});

Vue.filter('quantity', function (value) {
    if (value === undefined || value === null) return '0 buah';
    return value + ' buah';
});

Vue.filter('formatDate', function (value) {
    if (!value) return '';

    const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const date = new Date(value);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
});

// Main Vue Instance
const app = new Vue({
    el: '#app',
    data: {
        activeTab: 'stok',
        stok: [],
        tracking: [],
        paket: [],
        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        isLoading: true,
        errorMessage: ''
    },
    async mounted() {
        try {
            const data = await DataService.loadData();

            this.stok = data.stok || [];
            this.tracking = data.tracking || [];
            this.paket = data.paket || [];
            this.upbjjList = data.upbjjList || [];
            this.kategoriList = data.kategoriList || [];
            this.pengirimanList = data.pengirimanList || [];

            this.isLoading = false;

            console.log('Data loaded successfully');

            // Initialize Lucide icons after Vue renders
            this.$nextTick(() => {
                if (typeof lucide !== 'undefined') lucide.createIcons();
            });
        } catch (error) {
            this.errorMessage = 'Gagal memuat data. Pastikan file dataBahanAjar.json tersedia.';
            this.isLoading = false;
            console.error('Error loading data:', error);
        }
    },
    methods: {
        switchTab(tab) {
            this.activeTab = tab;
            // Re-init Lucide icons when tab changes
            this.$nextTick(() => {
                if (typeof lucide !== 'undefined') lucide.createIcons();
            });
        },

        handleOrderCreated(newOrder) {
            this.tracking.push(newOrder);
            console.log('New order created:', newOrder);
            // Switch to tracking tab
            this.activeTab = 'tracking';
            this.$nextTick(() => {
                if (typeof lucide !== 'undefined') lucide.createIcons();
            });
        }
    }
});


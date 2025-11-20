// DO Tracking Component
// Template ID: tpl-tracking
Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: {
        trackingData: { type: Array, required: true },
        paketList: { type: Array, required: true },
        pengirimanList: { type: Array, required: true },
        stokData: { type: Array, required: true }
    },
    data() {
        return {
            searchQuery: '',
            searchType: 'do',
            searchResults: [],
            newProgress: {}
        };
    },
    methods: {
        searchTracking() {
            if (!this.searchQuery.trim()) { this.searchResults = []; return; }
            const query = this.searchQuery.trim().toLowerCase();
            this.searchResults = this.trackingData.filter(item => {
                const doNumber = Object.keys(item)[0];
                const data = item[doNumber];
                return this.searchType === 'do' ? doNumber.toLowerCase().includes(query) : data.nim.toLowerCase().includes(query);
            });
        },
        clearSearch() {
            this.searchQuery = ''; this.searchResults = []; this.searchType = 'do';
        },
        addProgress(doNumber) {
            if (!this.newProgress[doNumber] || !this.newProgress[doNumber].trim()) return;
            const trackingItem = this.trackingData.find(item => Object.keys(item)[0] === doNumber);
            if (trackingItem) {
                const formattedDateTime = this.formatDateTime(new Date());
                trackingItem[doNumber].perjalanan.push({ waktu: formattedDateTime, keterangan: this.newProgress[doNumber] });
                this.newProgress[doNumber] = '';
                this.searchTracking();
            }
        },
        formatDateTime(date) {
            const pad = (n) => String(n).padStart(2, '0');
            return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
        }
    }
});

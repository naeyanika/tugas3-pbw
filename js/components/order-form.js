// Order Form Component
// Template ID: tpl-order
Vue.component('order-form', {
    template: '#tpl-order',
    props: {
        paketList: { type: Array, required: true },
        pengirimanList: { type: Array, required: true },
        trackingData: { type: Array, required: true },
        stokData: { type: Array, required: true }
    },
    data() {
        return {
            formData: { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: this.getCurrentDate(), totalHarga: 0 },
            errors: {}
        };
    },
    computed: {
        generatedDONumber() {
            const year = new Date().getFullYear();
            let maxSequence = 0;
            this.trackingData.forEach(item => {
                const doNumber = Object.keys(item)[0];
                const match = doNumber.match(/DO(\d{4})-(\d+)/);
                if (match && parseInt(match[1]) === year) {
                    maxSequence = Math.max(maxSequence, parseInt(match[2]));
                }
            });
            return `DO${year}-${(maxSequence + 1).toString().padStart(4, '0')}`;
        },
        selectedPaket() {
            return this.formData.paket ? this.paketList.find(p => p.kode === this.formData.paket) : null;
        }
    },
    watch: {
        'formData.paket'(newVal) {
            const paket = newVal ? this.paketList.find(p => p.kode === newVal) : null;
            this.formData.totalHarga = paket ? paket.harga : 0;
        }
    },
    methods: {
        getCurrentDate() {
            const today = new Date();
            const pad = (n) => String(n).padStart(2, '0');
            return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
        },
        getMatkulName(kodeMK) {
            const matkul = this.stokData.find(item => item.kode === kodeMK);
            return matkul ? matkul.judul : 'Tidak ditemukan';
        },
        validateForm() {
            this.errors = {};
            if (!this.formData.nim || this.formData.nim.length < 9) this.errors.nim = 'NIM minimal 9 digit';
            if (!this.formData.nama) this.errors.nama = 'Nama wajib';
            if (!this.formData.ekspedisi) this.errors.ekspedisi = 'Pilih ekspedisi';
            if (!this.formData.paket) this.errors.paket = 'Pilih paket';
            return Object.keys(this.errors).length === 0;
        },
        submitOrder() {
            if (!this.validateForm()) return;
            const doNumber = this.generatedDONumber;
            const formattedDateTime = this.formatDateTime(new Date());
            const newOrder = {
                [doNumber]: {
                    nim: this.formData.nim,
                    nama: this.formData.nama,
                    status: 'Dalam Proses',
                    ekspedisi: this.formData.ekspedisi,
                    tanggalKirim: this.formData.tanggalKirim,
                    paket: this.formData.paket,
                    total: this.formData.totalHarga,
                    perjalanan: [{ waktu: formattedDateTime, keterangan: 'Pesanan dibuat' }]
                }
            };
            this.$emit('order-created', newOrder);
            this.formData = { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: this.getCurrentDate(), totalHarga: 0 };
            this.errors = {};
        },
        formatDateTime(date) {
            const pad = (n) => String(n).padStart(2, '0');
            return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
        }
    }
});

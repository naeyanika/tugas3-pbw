// App Modal Component
// Template ID: tpl-modal
Vue.component('app-modal', {
    template: '#tpl-modal',
    props: {
        show: { type: Boolean, default: false },
        title: { type: String, default: 'Modal' }
    },
    methods: {
        close() {
            this.$emit('close');
        }
    }
});

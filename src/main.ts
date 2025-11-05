import '@/assets/main.scss';
import { createApp } from 'vue'
import { useHandleError } from './composables/useHandleError';
import ErrorWindow from '@/components/ErrorWindow.vue';
import App from './App.vue'

const app = createApp(App)

const { handleError } = useHandleError();
app.config.errorHandler = (err) => handleError(err as Error);

const errorApp = createApp(ErrorWindow);
const div = document.createElement('div');
document.body.appendChild(div);
errorApp.mount(div);

app.mount('#app')
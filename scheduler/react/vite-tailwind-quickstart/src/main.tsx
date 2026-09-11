import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerLicense } from '@primeui/license-manager';
import App from '@/App';
import '@primeui/scheduler-style/style.css';
import '@/assets/css/main.css';
import '@/assets/css/scheduler-theme.css';

const licenseKey = import.meta.env.VITE_PRIMEUI_LICENSE;

if (licenseKey) {
    registerLicense({ primeui: licenseKey });
}

createRoot(document.getElementById('root') as HTMLElement).render(
    <StrictMode>
        <App />
    </StrictMode>
);

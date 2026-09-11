import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PrimeReactProvider } from '@primereact/core';
import Aura from '@primeuix/themes/aura';
import { registerLicense } from '@primeui/license-manager';
import App from '@/App';
import '@primeui/texteditor-style/style.css';
import '@primeui/texteditor-style/themes/primeone.css';
import '@/components/primeui/texteditor/assets/style/components.css';
import '@/assets/css/main.css';

const licenseKey = import.meta.env.VITE_PRIMEUI_LICENSE;

if (licenseKey) {
    registerLicense({ primeui: licenseKey });
}

createRoot(document.getElementById('root') as HTMLElement).render(
    <StrictMode>
        <PrimeReactProvider theme={{ preset: Aura, options: { darkModeSelector: '.p-dark' } }}>
            <App />
        </PrimeReactProvider>
    </StrictMode>
);

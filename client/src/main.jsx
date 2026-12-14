import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ThemeProvider } from './context/Theme.context.jsx'
import { AuthProvider } from './context/Auth.context.jsx'

// Capture PWA install prompt early before /install mounts
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__deferredPWAEvent = e;
});

// Clear cached prompt if installed via the browser's own address-bar icon
window.addEventListener('appinstalled', () => {
  window.__deferredPWAEvent = null;
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <ThemeProvider>
    <App />
    </ThemeProvider>
    </AuthProvider>
  </StrictMode>
)



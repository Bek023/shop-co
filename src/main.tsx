import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { CartProvider } from './store/cart/CartProvider';
import { SessionProvider } from './store/session/SessionProvider';
import { ToastProvider } from './store/toast/ToastProvider';
import './styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <SessionProvider>
        <CartProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </CartProvider>
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
);

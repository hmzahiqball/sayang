import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ensureGsapRegistered } from '@/lib/gsap';
import App from './App';
import './index.css';

ensureGsapRegistered();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

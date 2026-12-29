import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const ComercioPreview = import.meta.env.DEV
  ? lazy(() => import('./components/comercio/ComercioPreview.tsx'))
  : null;
const showComercioPreview = ComercioPreview !== null && window.location.pathname === '/preview/comercio';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {showComercioPreview && ComercioPreview ? (
      <Suspense fallback={null}>
        <ComercioPreview />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);

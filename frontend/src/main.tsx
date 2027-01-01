import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx';

async function enableMocking() {
  const isMockEnabled =
    import.meta.env.VITE_ENABLE_MOCK_API === 'true';

  if (!import.meta.env.DEV || !isMockEnabled) {
    return;
  }

  const { worker } = await import('./mocks/browser');

  return worker.start({
    onUnhandledFrame: 'bypass'
  });
}

async function bootstrap() {
  await enableMocking();

  createRoot(
    document.getElementById('root')!
  ).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void bootstrap();

import './App.css'

import { RouterProvider } from 'react-router-dom';
import { router } from './app/router.tsx';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './app/queryClient.ts';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {import.meta.env.DEV && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  )
}

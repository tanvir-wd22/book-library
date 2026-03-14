import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import myrouter from './routes/MyRouter';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={myrouter}></RouterProvider>
  </StrictMode>
);

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { ThemeContext } from './context/ThemeContext';
import router from './router'
import "@fontsource/montserrat";
import "@fontsource/montserrat/700.css";
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeContext>
      <RouterProvider router={router} />
    </ThemeContext>
  </StrictMode>,
)

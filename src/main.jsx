import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/glass.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
// import AOS from 'aos'
// import 'aos/dist/aos.css'

// Initialize AOS
// AOS.init({
//   duration: 800,
//   offset: 100,
//   once: true,
//   easing: 'ease-out-cubic',
// })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

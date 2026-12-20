import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import './styles.css'
import PageAfrica from './pages/page-africa/PageAfrica'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <PageAfrica />
    </MotionConfig>
  </StrictMode>,
)

import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Practice from './pages/Practice'
import Lectures from './pages/Lectures'
import Press from './pages/Press'
import News from './pages/News'
import Accessibility from './pages/Accessibility'
import Privacy from './pages/Privacy'

const titles: Record<string, string> = {
  '/': 'עו"ד גבריאלה ליברמן | ליווי משפטי לנפגעות ונפגעי עבירות מין ואלימות',
  '/about': 'אודות | עו"ד גבריאלה ליברמן',
  '/practice': 'תחומי עיסוק | עו"ד גבריאלה ליברמן',
  '/lectures': 'המסיבה - הרצאה לנוער ולהורים | עו"ד גבריאלה ליברמן',
  '/press': 'בתקשורת | עו"ד גבריאלה ליברמן',
  '/accessibility': 'הצהרת נגישות | עו"ד גבריאלה ליברמן',
  '/privacy': 'מדיניות פרטיות | עו"ד גבריאלה ליברמן',
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const title = titles[pathname] ?? titles['/']
    document.title = title
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* WCAG 2.4.1 - lets keyboard and screen-reader users jump the header */}
        <Box component="a" href="#main" className="skip-link">
          דילוג לתוכן הראשי
        </Box>
        <Header />
        <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1, '&:focus': { outline: 'none' } }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/lectures" element={<Lectures />} />
            <Route path="/press" element={<Press />} />
            <Route path="/news" element={<News />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  )
}

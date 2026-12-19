import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Header from './components/Header'
import Footer from './components/Footer'
import { pageSeo, siteMeta } from './content/site'
import Home from './pages/Home'
import About from './pages/About'
import Practice from './pages/Practice'
import Lectures from './pages/Lectures'
import Press from './pages/Press'
import News from './pages/News'
import Accessibility from './pages/Accessibility'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

/** set a <meta> or <link> that index.html already carries, by attribute */
function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** add or drop the robots meta; the document carries none by default */
function setRobots(value: string | null) {
  const existing = document.head.querySelector('meta[name="robots"]')
  if (value === null) {
    existing?.remove()
    return
  }
  if (existing) {
    existing.setAttribute('content', value)
    return
  }
  const el = document.createElement('meta')
  el.setAttribute('name', 'robots')
  el.setAttribute('content', value)
  document.head.appendChild(el)
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // a deep link brings its own scroll target - the page that owns the anchor
    // scrolls to it, so do not fight it from here
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    // every real page has an entry, so a miss here is the 404 route
    const known = pathname in pageSeo
    const seo = known ? pageSeo[pathname] : pageSeo['*']
    const url = `${siteMeta.origin}${pathname === '/' ? '/' : pathname}`
    document.title = seo.title
    setMeta('meta[name="description"]', 'content', seo.description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:title"]', 'content', seo.title)
    setMeta('meta[property="og:description"]', 'content', seo.description)
    setMeta('meta[property="og:url"]', 'content', url)
    // an address that is not a page should not be indexed
    setRobots(known ? null : 'noindex, follow')
  }, [pathname])

  return null
}

/* On GitHub Pages every page sits under /gabriellalaw/, so the router has
 * to know that prefix or no route would ever match. Vite fills BASE_URL in
 * at build time: '/' when running locally, '/gabriellalaw/' in the build.
 * The trailing slash is trimmed because the router wants it without. */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  )
}

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { practice, home } from '../content/site'
import { green, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import AccordionItem from '../components/AccordionItem'
import CtaBand from '../components/CtaBand'
import claim from '../assets/claim.webp'

export default function Practice() {
  const { hash } = useLocation()
  const hashId = decodeURIComponent(hash.replace('#', ''))
  const fromHash = practice.items.some((it) => it.id === hashId) ? hashId : null

  // which panel is open is derived, not stored twice: the URL decides it until
  // the reader clicks something, and the click is remembered against the hash
  // it was made under, so a later back or forward hands control back to the URL
  const [choice, setChoice] = useState<{ hash: string; id: string | null } | null>(null)
  const open = choice && choice.hash === hash ? choice.id : fromHash
  const toggle = (id: string) => setChoice({ hash, id: open === id ? null : id })

  // deep links: /practice#civil brings that panel into view. Runs on every hash
  // change, so back and forward work and a pasted URL behaves like a click.
  useEffect(() => {
    const id = decodeURIComponent(hash.replace('#', ''))
    if (!id || !practice.items.some((it) => it.id === id)) return
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // one frame later, so the panel has opened before the position is measured.
    // scroll-margin-top on [id] keeps the row clear of the sticky header.
    const frame = requestAnimationFrame(() =>
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }),
    )
    return () => cancelAnimationFrame(frame)
  }, [hash])

  return (
    <>
      <PageHero image={claim} title={practice.heroTitle} lead={practice.heroLead} scrim />

      {/* what to do now */}
      <Box component="section" aria-labelledby="practice-intro-title" sx={{ pt: sectionPy, pb: { xs: 2, md: 3 } }}>
        <Container>
          <Box sx={{ maxWidth: 900, mx: 'auto' }}>
            <Typography id="practice-intro-title" variant="h2" sx={{ color: green, mb: { xs: 3.5, md: 5 } }}>
              {practice.intro.title}
            </Typography>
            {practice.intro.paras.map((p) => (
              <Typography key={p} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 }, maxWidth: textMax }}>
                {p}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ pb: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 900, mx: 'auto' }}>
            {practice.items.map((it) => (
              <AccordionItem
                key={it.id}
                id={it.id}
                title={it.title}
                headingComponent="h2"
                open={open === it.id}
                onToggle={() => toggle(it.id)}
              >
                {it.paragraphs.map((p) => (
                  <Typography key={p} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 }, maxWidth: textMax, '&:last-of-type': { mb: 0 } }}>
                    {p}
                  </Typography>
                ))}
              </AccordionItem>
            ))}
          </Box>
        </Container>
      </Box>

      <CtaBand text={home.closing.title} supporting={home.closing.body} />
    </>
  )
}

import { useState } from 'react'
import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Collapse from '@mui/material/Collapse'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { lectures, contact } from '../content/site'
import { green, cream, card, lineC, mint, greenSoft } from '../theme/theme'
import PageHero from '../components/PageHero'
import lectureHall from '../assets/lecture-hall.jpg'
import party from '../assets/party.jpg'

/** centred heading with a rule either side, as in the design */
function SectionTitle({ children, light = false }: { children: ReactNode; light?: boolean }) {
  const rule = (
    <Box
      sx={{
        display: { xs: 'none', sm: 'block' },
        width: { sm: 56, md: 100 },
        height: '2px',
        bgcolor: light ? mint : green,
        opacity: light ? 0.7 : 0.45,
        flexShrink: 0,
      }}
    />
  )
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 2, md: 3 },
        mb: { xs: 3.5, md: 5 },
      }}
    >
      {rule}
      <Typography variant="h2" sx={{ color: light ? cream : green, textAlign: 'center' }}>
        {children}
      </Typography>
      {rule}
    </Box>
  )
}

export default function Lectures() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      {/* ---- hall photo, with the lecture title over it like every other page ---- */}
      <PageHero
        image={lectureHall}
        imagePosition="center 85%"
        title={lectures.heroTitle}
        lead={lectures.heroLead}
        scrim
      />

      {/* ---- title band ---- */}
      <Box sx={{ bgcolor: cream, py: { xs: 5, md: 7 }, textAlign: 'center' }}>
        <Container>
          <Typography
            sx={{
              color: green,
              opacity: 0.85,
              fontSize: { xs: '1.05rem', md: '1.4rem' },
              fontWeight: 500,
              maxWidth: 860,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            {lectures.subtitle}
          </Typography>
          <Typography
            sx={{
              mt: { xs: 2.5, md: 3 },
              color: greenSoft,
              fontSize: { xs: '0.9rem', md: '1rem' },
              fontWeight: 500,
              maxWidth: 760,
              mx: 'auto',
            }}
          >
            {lectures.byline}
          </Typography>
        </Container>
      </Box>

      {/* ---- audience panel on the right, the photo on the left ---- */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'stretch' }}>
        {/* first child lands on the RIGHT in RTL */}
        <Box
          sx={{
            bgcolor: green,
            color: cream,
            px: { xs: 3, md: 6 },
            py: { xs: 5, md: 7 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: { md: 440 },
          }}
        >
          <Typography variant="h2" sx={{ color: cream, mb: 2, fontSize: { xs: '1.6rem', md: '2.3rem' } }}>
            {lectures.audience.title}
          </Typography>
          <Box sx={{ width: 72, height: '3px', bgcolor: mint, opacity: 0.85, mb: 3 }} />
          <Box sx={{ display: 'grid', gap: 1.25 }}>
            {lectures.audience.items.map((a) => (
              <Typography
                key={a}
                sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, fontWeight: 500, opacity: 0.96 }}
              >
                <Box component="span" sx={{ color: mint, marginInlineEnd: 1 }}>
                  ★
                </Box>
                {a}
              </Typography>
            ))}
          </Box>
          <Typography sx={{ mt: 2.5, fontSize: '0.95rem', opacity: 0.8, maxWidth: 420, lineHeight: 1.75 }}>
            {lectures.audience.note}
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            href={contact.phoneHref}
            sx={{ mt: { xs: 3.5, md: 4 }, px: 6, py: 1.6, fontSize: '1.05rem' }}
          >
            {lectures.audience.cta}
          </Button>
        </Box>

        <Box
          component="img"
          src={party}
          alt="קבוצת בני נוער במסיבה"
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            minHeight: { xs: 240, md: 440 },
            objectFit: 'cover',
          }}
        />
      </Box>

      {/* ---- the two question cards ---- */}
      <Box sx={{ bgcolor: cream, pt: { xs: 5, md: 7 } }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: { xs: 2.5, md: 4 },
              maxWidth: 1000,
              mx: 'auto',
            }}
          >
            {lectures.cards.map((c) => (
              <Box
                key={c.title}
                sx={{
                  bgcolor: card,
                  border: `1px solid ${lineC}`,
                  borderRadius: 3,
                  px: { xs: 3, md: 4 },
                  py: { xs: 3.5, md: 4.5 },
                  textAlign: 'center',
                }}
              >
                <Typography variant="h4" component="h3" sx={{ color: green, mb: 1.75, fontSize: { xs: '1.3rem', md: '1.6rem' } }}>
                  {c.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{c.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- why this lecture ---- */}
      <Box sx={{ bgcolor: cream, py: { xs: 5, md: 8 } }}>
        <Container>
          <SectionTitle>{lectures.why.title}</SectionTitle>
          <Box sx={{ maxWidth: 900, mx: 'auto', display: 'grid', gap: { xs: 2.5, md: 3 } }}>
            {lectures.why.paras.map((t, i) => (
              <Typography key={i} sx={{ color: 'text.secondary', lineHeight: 1.95, fontSize: { md: '1.05rem' } }}>
                {t}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- what you walk away with ---- */}
      <Box sx={{ bgcolor: cream, pb: { xs: 5, md: 8 } }}>
        <Container>
          <SectionTitle>{lectures.takeaways.title}</SectionTitle>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: { xs: 1.75, md: 2.5 },
              maxWidth: 1000,
              mx: 'auto',
            }}
          >
            {lectures.takeaways.items.map((t, i) => (
              <Box
                key={t}
                sx={{
                  bgcolor: card,
                  border: `1px solid ${lineC}`,
                  borderRadius: 3,
                  px: { xs: 2.5, md: 3 },
                  py: { xs: 2.25, md: 2.75 },
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.75,
                  // the odd last one runs the full width
                  gridColumn: { md: i === lectures.takeaways.items.length - 1 && i % 2 === 0 ? '1 / -1' : 'auto' },
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    flexShrink: 0,
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    bgcolor: mint,
                    color: green,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    mt: '2px',
                  }}
                >
                  ✓
                </Box>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{t}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- what the lecture covers ---- */}
      <Box sx={{ bgcolor: cream, pb: { xs: 5, md: 9 } }}>
        <Container>
          <SectionTitle>{lectures.topicsTitle}</SectionTitle>
          <Box sx={{ display: 'grid', gap: 2, maxWidth: 980, mx: 'auto' }}>
            {lectures.topics.map((t, i) => {
              const isOpen = open === i
              return (
                <Box
                  key={t.title}
                  sx={{
                    border: `1px solid ${lineC}`,
                    borderRadius: 3,
                    bgcolor: isOpen ? card : 'transparent',
                    overflow: 'hidden',
                    transition: 'background-color .25s ease',
                  }}
                >
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    sx={{
                      all: 'unset',
                      boxSizing: 'border-box',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                      width: '100%',
                      px: { xs: 2.5, md: 3.5 },
                      py: { xs: 2, md: 2.4 },
                    }}
                  >
                    <Typography variant="h5" component="h3" sx={{ color: green, fontSize: { xs: '1.02rem', md: '1.2rem' } }}>
                      <Box component="span" sx={{ color: greenSoft, marginInlineEnd: 1.25 }}>
                        {i + 1}.
                      </Box>
                      {t.title}
                    </Typography>
                    {/* plus that becomes a minus */}
                    <Box sx={{ position: 'relative', width: 18, height: 18, flexShrink: 0 }}>
                      <Box sx={{ position: 'absolute', top: '50%', left: 0, width: 18, height: '2px', mt: '-1px', bgcolor: green }} />
                      <Box
                        sx={{
                          position: 'absolute',
                          left: '50%',
                          top: 0,
                          width: '2px',
                          height: 18,
                          ml: '-1px',
                          bgcolor: green,
                          transform: isOpen ? 'scaleY(0)' : 'scaleY(1)',
                          transition: 'transform .25s ease',
                        }}
                      />
                    </Box>
                  </Box>
                  <Collapse in={isOpen} timeout={320} unmountOnExit>
                    <Box sx={{ px: { xs: 2.5, md: 3.5 }, pb: { xs: 2.5, md: 3.5 } }}>
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>{t.body}</Typography>
                    </Box>
                  </Collapse>
                </Box>
              )
            })}
          </Box>
        </Container>
      </Box>

      {/* ---- why Gabi ---- */}
      <Box sx={{ bgcolor: green, color: cream, py: { xs: 6, md: 9 } }}>
        <Container>
          <SectionTitle light>{lectures.whyGabi.title}</SectionTitle>
          <Box sx={{ maxWidth: 880, mx: 'auto', display: 'grid', gap: { xs: 2.25, md: 2.75 } }}>
            {lectures.whyGabi.items.map((t) => (
              <Box key={t} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Box
                  aria-hidden
                  sx={{ flexShrink: 0, width: 9, height: 9, borderRadius: '50%', bgcolor: mint, mt: '11px' }}
                />
                <Typography sx={{ lineHeight: 1.9, opacity: 0.94, fontSize: { md: '1.05rem' } }}>{t}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ textAlign: 'center', mt: { xs: 4.5, md: 6 } }}>
            <Button
              variant="contained"
              color="secondary"
              href={contact.phoneHref}
              sx={{ px: 6, py: 1.6, fontSize: '1.05rem' }}
            >
              {lectures.audience.cta}
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  )
}

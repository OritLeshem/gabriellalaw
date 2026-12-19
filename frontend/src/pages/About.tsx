import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { about } from '../content/site'
import { green, cream, sectionPy, textMax } from '../theme/theme'
import { HERO_XS, HERO_MD, HERO_PT_XS, HERO_PT_MD, cornerScrim } from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import atrium from '../assets/atrium-v2.webp'
import claim from '../assets/claim.webp'
import courthouse from '../assets/courthouse.webp'

const imgs: Record<string, string> = { claim, courthouse }

export default function About() {
  return (
    <>
      {/* hero: portrait over the courthouse atrium */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          bgcolor: green,
          color: '#fff',
          overflow: 'hidden',
          minHeight: { xs: HERO_XS, md: HERO_MD },
          display: 'flex',
          alignItems: 'flex-start',
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${atrium})`,
            backgroundSize: 'cover',
            // framed on the hall itself: the skylight at the top and the
            // polished floor at the foot both fall outside the band
            backgroundPosition: 'center 55%',
          }}
        />
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: cornerScrim }} />
        <Container sx={{ position: 'relative' }}>
          <Box
            sx={{
              pt: { xs: `${HERO_PT_XS}px`, md: `${HERO_PT_MD}px` },
              pb: { xs: 4, md: 6 },
              maxWidth: 820,
            }}
          >
            <Typography variant="h1" sx={{ mb: 2.5, whiteSpace: 'pre-line' }}>
              {about.heroTitle}
            </Typography>
            <Typography
              component="p"
              sx={{ fontSize: { xs: '1.0625rem', md: '1.3125rem' }, lineHeight: 1.7, maxWidth: textMax, opacity: 0.94 }}
            >
              {about.heroLead.map((line, j, all) => (
                // each line is its own block, so it always starts on a new row
                <Box
                  key={line}
                  component="span"
                  sx={{ display: 'block', mb: j < all.length - 1 ? { xs: 0.9, md: 1.25 } : 0 }}
                >
                  {line}
                </Box>
              ))}
            </Typography>
            <Typography
              sx={{ mt: { xs: 2, md: 2.5 }, fontSize: { xs: '1.0625rem', md: '1.25rem' }, fontWeight: 600 }}
            >
              {about.heroClosing}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* alternating story blocks */}
      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          {about.blocks.map((b, i) => (
            <Box
              key={b.title}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                gap: { xs: 3.5, md: 7 },
                alignItems: 'center',
                mb: { xs: 7, md: 11 },
                '&:last-of-type': { mb: 0 },
              }}
            >
              <Box sx={{ order: { xs: 2, md: i % 2 === 0 ? 2 : 1 } }}>
                <Box
                  component="img"
                  src={imgs[b.image]}
                  alt={b.alt}
                  loading="lazy"
                  width={800}
                  height={600}
                  sx={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '6px',
                    display: 'block',
                    aspectRatio: '4 / 3',
                    objectFit: 'cover',
                  }}
                />
              </Box>
              <Box sx={{ order: { xs: 1, md: i % 2 === 0 ? 1 : 2 } }}>
                <Typography variant="h2" sx={{ color: green, mb: 3 }}>
                  {b.title}
                </Typography>
                {b.paras.map((p) => (
                  <Typography key={p} sx={{ color: 'text.secondary', mb: 2.5, maxWidth: textMax }}>
                    {p}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Container>
      </Box>

      {/* how I work: three plain columns, no cards and no icons */}
      <Box component="section" aria-labelledby="method-title" sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Typography id="method-title" variant="h2" sx={{ color: green, mb: { xs: 4, md: 6 } }}>
            {about.method.title}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 4, md: 7 },
            }}
          >
            {about.method.items.map((m) => (
              <Box key={m.title}>
                <Typography variant="h3" component="h3" sx={{ color: green, mb: 1.5 }}>
                  {m.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary' }}>{m.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <CtaBand text={about.closingQuote} attribution={about.closingAttribution} />
    </>
  )
}

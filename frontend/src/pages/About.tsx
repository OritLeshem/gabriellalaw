import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { about } from '../content/site'
import { green, lineC } from '../theme/theme'
import { HERO_XS, HERO_MD, HERO_PT_XS, HERO_PT_MD } from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import atrium from '../assets/atrium-v2.jpg'
import signing from '../assets/signing.jpg'
import claim from '../assets/claim.jpg'
import courthouse from '../assets/courthouse.webp'
import gabi from '../assets/gabi.png'

const imgs: Record<string, string> = { atrium, signing, courthouse, claim }

export default function About() {
  return (
    <>
      {/* hero: portrait over the courthouse atrium */}
      <Box
        sx={{
          position: 'relative',
          bgcolor: green,
          color: '#fff',
          overflow: 'hidden',
          minHeight: { xs: HERO_XS, md: HERO_MD },
          display: 'flex',
          alignItems: 'stretch',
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
        {/* the same wash the inner-page heroes carry: green cast from the
            top-right corner, where the RTL title begins, fading out towards the
            bottom left so the hall and Gabi keep the atrium's light. Written
            mirrored on purpose - stylis-plugin-rtl flips left/right, gradients
            included, so `to bottom right` reaches the browser as `to bottom
            left` */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom right, rgba(14,59,50,0.94) 0%, rgba(14,59,50,0.78) 22%, rgba(14,59,50,0.44) 45%, rgba(14,59,50,0.16) 66%, rgba(14,59,50,0) 85%)',
          }}
        />
        <Container sx={{ position: 'relative', display: 'flex' }}>
          <Box
            sx={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
              gap: { xs: 2, md: 5 },
              alignItems: 'end',
            }}
          >
            {/* the wrapper holds the column's width; the portrait itself is taken
                out of flow so that growing her cannot stretch the hero */}
            <Box
              sx={{
                position: 'relative',
                width: { xs: 230, md: 440 },
                alignSelf: 'stretch',
                order: { xs: 2, md: 2 },
                mx: { xs: 'auto', md: 0 },
              }}
            >
              <Box
                component="img"
                src={gabi}
                alt="עו״ד גבריאלה ליברמן"
                sx={{
                  position: 'absolute',
                  insetInlineStart: 0,
                  // she is taller than the hero at this size; the hero's own
                  // overflow:hidden crops her torso flush with the band edge
                  bottom: { xs: 0, md: -60 },
                  width: '100%',
                  display: 'block',
                }}
              />
            </Box>
            <Box
              sx={{
                alignSelf: 'start',
                pt: { xs: `${HERO_PT_XS}px`, md: `${HERO_PT_MD}px` },
                pb: { xs: 3, md: 5 },
                order: { xs: 1, md: 1 },
              }}
            >
              <Typography variant="h1" sx={{ mb: 2, whiteSpace: 'pre-line' }}>
                {about.heroTitle}
              </Typography>
              <Typography sx={{ fontSize: { xs: '1rem', md: '1.12rem' }, lineHeight: 1.75, maxWidth: 560, opacity: 0.93 }}>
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
            </Box>
          </Box>
        </Container>
      </Box>

      {/* alternating story blocks */}
      <Box sx={{ py: { xs: 7, md: 10 } }}>
        <Container>
          {about.blocks.map((b, i) => (
            <Box
              key={b.title}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                gap: { xs: 3, md: 7 },
                alignItems: 'center',
                mb: { xs: 6, md: 9 },
                '&:last-of-type': { mb: 0 },
              }}
            >
              <Box sx={{ order: { xs: 2, md: i % 2 === 0 ? 2 : 1 } }}>
                <Box
                  component="img"
                  src={imgs[b.image]}
                  alt=""
                  sx={{
                    width: '100%',
                    borderRadius: 4,
                    display: 'block',
                    border: `1px solid ${lineC}`,
                    aspectRatio: '4 / 3',
                    objectFit: 'cover',
                  }}
                />
              </Box>
              <Box sx={{ order: { xs: 1, md: i % 2 === 0 ? 1 : 2 } }}>
                <Typography variant="h2" sx={{ mb: 2.5 }}>
                  {b.title}
                </Typography>
                {b.paras.map((p, j) => (
                  <Typography key={j} sx={{ color: 'text.secondary', mb: 2 }}>
                    {p}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Container>
      </Box>

      <CtaBand text={about.ctaBand} />
    </>
  )
}

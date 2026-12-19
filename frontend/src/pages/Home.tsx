import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { home } from '../content/site'
import { green, greenSoft, cream, lineC } from '../theme/theme'
import boardroom from '../assets/hero-boardroom-v2.jpg'
import gabi from '../assets/gabi.png'

// the home hero keeps its own constants rather than PageHero's HERO_XS /
// HERO_MD, so it can be set apart from the inner pages whenever we want. It is
// currently the same 420 as the About band: the photo is cropped to exactly
// that height, so at this size it is painted pixel for pixel.
const HOME_HERO_XS = 400
const HOME_HERO_MD = 420

export default function Home() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: HOME_HERO_XS, md: HOME_HERO_MD },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#fff',
          overflow: 'hidden',
        }}
      >
        <Box
          aria-hidden
          sx={{
            // the wall above the windows is cropped out of the file itself, so
            // the band simply shows the photo as it is - no zooming, nothing to
            // clip away
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${boardroom})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* green scrim over the top and the middle only: a pool of brand green
            behind the centred headline and a wash down from the top edge, both
            gone by the lower third, so the lit tabletop keeps its own colour */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 85% 70% at 50% 48%, rgba(10,44,37,0.55) 0%, rgba(10,44,37,0.26) 56%, rgba(10,44,37,0) 100%), ' +
              'linear-gradient(to bottom, rgba(14,59,50,0.56) 0%, rgba(14,59,50,0.30) 46%, rgba(14,59,50,0.06) 78%, rgba(14,59,50,0) 100%)',
          }}
        />
        <Container sx={{ position: 'relative' }}>
          <Typography
            variant="h1"
            sx={{
              whiteSpace: 'pre-line',
              textShadow: '0 3px 18px rgba(8,32,27,0.55), 0 1px 3px rgba(8,32,27,0.5)',
              maxWidth: 880,
              mx: 'auto',
            }}
          >
            {home.heroTitle}
          </Typography>
        </Container>
      </Box>

      {/* ---------------- intro ---------------- */}
      <Box sx={{ bgcolor: cream, position: 'relative', overflow: 'hidden' }}>
        <Container sx={{ position: 'relative' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.62fr 1fr' },
              gap: { xs: 1, md: 4 },
              alignItems: 'stretch',
              minHeight: { md: 400 },
            }}
          >
            {/* ---- text: right column in RTL ---- */}
            <Box
              sx={{
                pt: { xs: 5, md: 6 },
                pb: { xs: 2, md: 5 },
                order: { xs: 1, md: 1 },
                // sit the block in the middle of the band, as the design has it
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                // the rule is inset top and bottom, as measured off the design
                // (starts ~15% down, stops ~15% short of the bottom)
                position: 'relative',
                '&::before': {
                  content: '""',
                  display: { xs: 'none', md: 'block' },
                  position: 'absolute',
                  insetInlineEnd: 0,
                  top: '15%',
                  bottom: '15%',
                  width: '2px',
                  bgcolor: greenSoft,
                },
              }}
            >
              <Box
                sx={{
                  // logical, so it is not flipped: inline-end is the LEFT side in RTL,
                  // giving the gap from the vertical rule and keeping the text
                  // flush right with the rule and the links below
                  paddingInlineEnd: { md: 4.5 },
                }}
              >
                <Typography variant="h2" sx={{ mb: 0.75 }}>
                  {home.introName}
                </Typography>
                <Typography
                  sx={{
                    letterSpacing: '0.34em',
                    fontWeight: 600,
                    color: green,
                    fontSize: '0.95rem',
                    mb: 3,
                  }}
                >
                  {home.introRole}
                </Typography>
                {home.introBody.map((lines, i) => (
                  <Typography
                    key={i}
                    sx={{
                      color: 'text.secondary',
                      maxWidth: 700,
                      mb: i < home.introBody.length - 1 ? { xs: 2.75, md: 3.25 } : 0,
                    }}
                  >
                    {lines.map((line) => (
                      // each line is its own block, so it always starts on a new row,
                      // with a gap under it so the two lines read as two separate lines
                      <Box
                        key={line}
                        component="span"
                        sx={{ display: 'block' }}
                      >
                        {line}
                      </Box>
                    ))}
                  </Typography>
                ))}
              </Box>

              <Box
                sx={{
                  mt: { xs: 3.5, md: 4.5 },
                  pt: { xs: 2.5, md: 3 },
                  // in RTL inline-end is the LEFT side - keeps the rule clear
                  // of the vertical line instead of running into it
                  marginInlineEnd: { md: 12 },
                  borderTop: `1px solid ${lineC}`,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: { xs: 1.25, md: 0 },
                }}
              >
                {home.introLinks.map((l, i) => (
                  <Box key={l} sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography
                      component={RouterLink}
                      to="/practice"
                      sx={{
                        fontWeight: 700,
                        color: green,
                        fontSize: { xs: '0.95rem', md: '1.02rem' },
                        px: { md: 2.75 },
                        '&:hover': { color: greenSoft },
                      }}
                    >
                      {l}
                    </Typography>
                    {i < home.introLinks.length - 1 && (
                      <Box
                        sx={{
                          display: { xs: 'none', md: 'block' },
                          width: '2px',
                          height: 22,
                          bgcolor: greenSoft,
                          opacity: 0.55,
                        }}
                      />
                    )}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ---- portrait: left column, flush to the bottom edge ---- */}
            <Box
              sx={{
                position: 'relative',
                order: { xs: 2, md: 2 },
                minHeight: { xs: 330, md: 440 },
                display: 'flex',
                alignItems: 'flex-end',
                // in RTL flex-end resolves to the LEFT edge, where the design puts her
                justifyContent: { xs: 'center', md: 'flex-end' },
              }}
            >
              <Box
                component="img"
                src={gabi}
                alt="עו״ד גבריאלה ליברמן"
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'block',
                  width: { xs: 330, md: '132%' },
                  maxWidth: { md: 'none' },
                  // in RTL the page's left edge is inline-END
                  marginInlineEnd: { md: '-34%' },
                  marginBottom: { xs: '-10px', md: '-40px' },
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}

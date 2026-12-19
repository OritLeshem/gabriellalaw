import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { contact, cta } from '../content/site'
import { green } from '../theme/theme'

// one height for every page but the home page, so the top of the screen
// does not jump as you move between them
export const HERO_XS = 400
export const HERO_MD = 420
// the h1 starts this far down on every hero, so the title does not jump
// vertically as you move from page to page
export const HERO_PT_XS = 48
export const HERO_PT_MD = 80

export default function PageHero({
  image,
  imagePosition = 'center',
  title,
  lead,
  height = HERO_MD,
  showCta = false,
  scrim = false,
}: {
  image?: string
  imagePosition?: string
  title: string
  lead?: string | string[]
  height?: number
  showCta?: boolean
  // for a photo that is bright where the type falls: lays brand green over
  // the side the text starts on, so white stays readable on it
  scrim?: boolean
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        bgcolor: green,
        color: '#fff',
        minHeight: { xs: HERO_XS, md: height },
        display: 'flex',
        alignItems: 'flex-start',
        overflow: 'hidden',
      }}
    >
      {/* optional: a text-only page gets the plain green band */}
      {image && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: imagePosition,
          }}
        />
      )}
      {image && scrim && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            // the title begins at the top RIGHT, and the green is cast from
            // that corner down to the bottom left. It is written here as its
            // mirror image on purpose: stylis-plugin-rtl flips every left/right
            // in the stylesheet, this gradient included, so `to bottom right`
            // is what reaches the browser as `to bottom left`
            background:
              'linear-gradient(to bottom right, rgba(14,59,50,0.94) 0%, rgba(14,59,50,0.78) 22%, rgba(14,59,50,0.44) 45%, rgba(14,59,50,0.16) 66%, rgba(14,59,50,0) 85%)',
          }}
        />
      )}
      <Container sx={{ position: 'relative' }}>
        <Box
          sx={{
            maxWidth: { xs: '100%', md: 560 },
            pt: { xs: `${HERO_PT_XS}px`, md: `${HERO_PT_MD}px` },
            pb: { xs: 4, md: 5 },
          }}
        >
          <Typography variant="h1" sx={{ whiteSpace: 'pre-line', mb: lead ? 2 : 0 }}>
            {title}
          </Typography>
          {lead && (
            <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7, opacity: 0.92 }}>
              {(Array.isArray(lead) ? lead : [lead]).map((line, j, all) => (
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
          )}
          {showCta && (
            <Button
              variant="contained"
              color="secondary"
              href={contact.phoneHref}
              endIcon={<ArrowBackIcon />}
              sx={{ mt: { xs: 3, md: 3.5 } }}
            >
              {cta.primary}
            </Button>
          )}
        </Box>
      </Container>
    </Box>
  )
}

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { contact, cta } from '../content/site'
import { green, textMax } from '../theme/theme'

// one height for every page but the home page, so the top of the screen
// does not jump as you move between them
export const HERO_XS = 400
export const HERO_MD = 440
// the h1 starts this far down on every hero, so the title does not jump
// vertically as you move from page to page
export const HERO_PT_XS = 48
export const HERO_PT_MD = 80

/** the green wash a photographic hero carries behind its type.
 *  Written mirrored on purpose: stylis-plugin-rtl flips every left/right in the
 *  stylesheet, gradients included, so `to bottom right` reaches the browser as
 *  `to bottom left` - i.e. cast from the top-right corner, where the Hebrew
 *  title begins, and gone before the opposite corner. */
export const cornerScrim =
  'linear-gradient(to bottom right, rgba(14,59,50,0.86) 0%, rgba(14,59,50,0.66) 22%, rgba(14,59,50,0.34) 44%, rgba(14,59,50,0.10) 66%, rgba(14,59,50,0) 82%)'

/** the same wash, carried further and heavier, for a hero whose photograph is
 *  bright enough to swallow the standard one - the sunlit atrium on /about. */
/** the wash carried right across, never fading out: for a hero whose
 *  photograph stays bright under a long block of text. The far end keeps
 *  a thin 0.22 veil - enough to hold the type, light enough to leave the
 *  photograph showing through. */
export const cornerScrimFull =
  'linear-gradient(to bottom right, rgba(14,59,50,0.945) 0%, rgba(14,59,50,0.860) 24%, rgba(14,59,50,0.704) 44%, rgba(14,59,50,0.516) 64%, rgba(14,59,50,0.329) 84%, rgba(14,59,50,0.22) 100%)'

export const cornerScrimStrong =
  'linear-gradient(to bottom right, rgba(14,59,50,0.93) 0%, rgba(14,59,50,0.82) 24%, rgba(14,59,50,0.62) 44%, rgba(14,59,50,0.38) 64%, rgba(14,59,50,0.14) 84%, rgba(14,59,50,0) 100%)'

export default function PageHero({
  image,
  imageY = 'center',
  title,
  lead,
  closing,
  height = HERO_MD,
  showCta = false,
  scrim = false,
}: {
  image?: string
  /** where the photograph is framed vertically: 'center', or a percentage
   *  such as '10%' for nearer the top. Horizontal is always centred.
   *  Note it is set as background-position-Y rather than the shorthand: the
   *  RTL plugin mirrors a percentage in `background-position`, so a
   *  shorthand '8%' came out of the browser as 92% and showed the far
   *  end of the photograph instead of the near one. */
  imageY?: string
  title: string
  lead?: string | string[]
  /** one emphasised line under the lead */
  closing?: string
  height?: number
  showCta?: boolean
  /** lay brand green over the corner the type starts in, for a bright photo.
   *  'strong' carries it further and heavier, for a photograph bright enough
   *  to swallow the standard wash. */
  scrim?: boolean | 'strong' | 'full'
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
            backgroundPositionX: 'center',
            backgroundPositionY: imageY,
          }}
        />
      )}
      {image && scrim && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              scrim === 'full' ? cornerScrimFull : scrim === 'strong' ? cornerScrimStrong : cornerScrim,
          }}
        />
      )}
      <Container sx={{ position: 'relative' }}>
        <Box
          sx={{
            maxWidth: { xs: '100%', md: 620 },
            pt: { xs: `${HERO_PT_XS}px`, md: `${HERO_PT_MD}px` },
            pb: { xs: 5, md: 7 },
          }}
        >
          <Typography variant="h1" sx={{ whiteSpace: 'pre-line', mb: lead ? { xs: 2, md: 2.5 } : 0 }}>
            {title}
          </Typography>
          {lead && (
            <Typography
              component="p"
              sx={{ fontSize: { xs: '1.0625rem', md: '1.3125rem' }, lineHeight: 1.7, maxWidth: textMax, opacity: 0.94 }}
            >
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
          {closing && (
            <Typography
              sx={{
                mt: { xs: 2, md: 2.5 },
                fontSize: { xs: '1.0625rem', md: '1.25rem' },
                fontWeight: 600,
                lineHeight: 1.6,
                maxWidth: textMax,
              }}
            >
              {closing}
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

import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { contact, help, legal, nav, footerBlurb } from '../content/site'
import { mint, footerBg, footerText, footerSecondary } from '../theme/theme'

/** the footer is the darkest band on the page, below the light closing
 *  banner - the three areas read as three, not one */
const footerLink = '#E4EEE9'
/** quieter than the body rules, because the ground here is already dark */
const footerLine = 'rgba(255,255,255,0.12)'

const linkSx = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  color: footerLink,
  fontSize: '16px',
  '&:hover': { color: mint },
}

/** footer navigation sits a step below the contact details */
const navLinkSx = { ...linkSx, fontSize: { xs: '15px', md: '16px' } }

const metaSx = { fontSize: '15px', color: footerSecondary, lineHeight: 1.7 }

/** phone numbers and e-mail addresses are latin: isolate them so RTL
 *  neighbours cannot reorder the digits around them */
function Ltr({ children }: { children: React.ReactNode }) {
  return (
    <Box component="span" dir="ltr" sx={{ unicodeBidi: 'isolate' }}>
      {children}
    </Box>
  )
}

// read once, at module load: it must not change between renders
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: footerBg, color: footerText, pt: { xs: 5, md: 7 }, pb: { xs: 3, md: 4 } }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr 1fr' },
            gap: { xs: 4.5, md: 6 },
            pb: { xs: 4, md: 5 },
          }}
        >
          {/* right column in RTL: who this is */}
          <Box>
            <Typography
              component="p"
              sx={{ fontSize: { xs: '21px', md: '24px' }, fontWeight: 600, color: footerText }}
            >
              {contact.name}
            </Typography>
            <Typography sx={{ ...metaSx, mt: 0.5, mb: 2 }}>{contact.role}</Typography>
            <Typography sx={{ ...metaSx, maxWidth: 360 }}>
              {footerBlurb.map((line) => (
                // each line is its own block, so it always starts on a new row
                <Box key={line} component="span" sx={{ display: 'block' }}>
                  {line}
                </Box>
              ))}
            </Typography>
          </Box>

          {/* centre column: the same navigation array the header uses */}
          <Box component="nav" aria-label="ניווט בתחתית העמוד">
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {nav.map((n) => (
                <Box component="li" key={n.to}>
                  <Link component={RouterLink} to={n.to} sx={navLinkSx}>
                    {n.label}
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>

          {/* left column: how to reach her */}
          <Box>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              <Box component="li">
                <Link href={contact.phoneHref} sx={linkSx}>
                  <Ltr>{contact.phoneDisplay}</Ltr>
                </Link>
              </Box>
              <Box component="li">
                <Link href={contact.emailHref} sx={linkSx}>
                  <Ltr>{contact.email}</Ltr>
                </Link>
              </Box>
              <Box component="li">
                <Link href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" sx={{ ...linkSx, gap: 1 }}>
                  <WhatsAppIcon fontSize="small" aria-hidden />
                  וואטסאפ
                </Link>
              </Box>
              <Box component="li">
                <Link href={contact.facebook} target="_blank" rel="noopener noreferrer" sx={{ ...linkSx, gap: 1 }}>
                  <FacebookIcon fontSize="small" aria-hidden />
                  פייסבוק
                </Link>
              </Box>
              <Box component="li">
                <Link href={contact.instagram} target="_blank" rel="noopener noreferrer" sx={{ ...linkSx, gap: 1 }}>
                  <InstagramIcon fontSize="small" aria-hidden />
                  אינסטגרם
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* crisis lines - kept because of who this site is for */}
        <Typography sx={{ ...metaSx, borderTop: `1px solid ${footerLine}`, pt: 2.5, pb: 2.5 }}>
          {help.text}
          {' · '}
          <Link href={`tel:${help.women}`} sx={{ color: footerLink, fontWeight: 600, '&:hover': { color: mint } }}>
            <Ltr>{help.women}</Ltr>
          </Link>
          {' (לנשים) · '}
          <Link href={`tel:${help.men}`} sx={{ color: footerLink, fontWeight: 600, '&:hover': { color: mint } }}>
            <Ltr>{help.men}</Ltr>
          </Link>
          {' (לגברים)'}
        </Typography>

        {/* required by law: accessibility statement, privacy policy, advocacy disclaimer */}
        <Box
          sx={{
            borderTop: `1px solid ${footerLine}`,
            pt: 2.5,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 1, md: 2 },
          }}
        >
          <Typography sx={{ ...metaSx, maxWidth: 620 }}>{legal}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2.5 }}>
            <Link component={RouterLink} to="/accessibility" sx={{ ...linkSx, fontWeight: 600, fontSize: '15px' }}>
              הצהרת נגישות
            </Link>
            <Link component={RouterLink} to="/privacy" sx={{ ...linkSx, fontWeight: 600, fontSize: '15px' }}>
              מדיניות פרטיות
            </Link>
            <Typography component="span" sx={{ ...metaSx, fontSize: { xs: '13px', md: '14px' } }}>
              © {year} {contact.name}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

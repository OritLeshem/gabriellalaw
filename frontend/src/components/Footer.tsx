import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { contact, help, legal, nav, footerBlurb } from '../content/site'
import { greenDeep, mint, lineLight } from '../theme/theme'

const linkSx = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  color: 'rgba(255,255,255,0.86)',
  fontSize: '1rem',
  '&:hover': { color: mint },
}

const metaSx = { fontSize: '0.9375rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }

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
    <Box component="footer" sx={{ bgcolor: greenDeep, color: '#fff', pt: { xs: 6, md: 8 }, pb: 2 }}>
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
            <Typography component="p" sx={{ fontSize: '1.25rem', fontWeight: 600 }}>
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
                  <Link component={RouterLink} to={n.to} sx={linkSx}>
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
        <Typography sx={{ ...metaSx, borderTop: `1px solid ${lineLight}`, pt: 2.5, pb: 2.5 }}>
          {help.text}
          {' · '}
          <Link href={`tel:${help.women}`} sx={{ color: mint, fontWeight: 600 }}>
            <Ltr>{help.women}</Ltr>
          </Link>
          {' (לנשים) · '}
          <Link href={`tel:${help.men}`} sx={{ color: mint, fontWeight: 600 }}>
            <Ltr>{help.men}</Ltr>
          </Link>
          {' (לגברים)'}
        </Typography>

        {/* required by law: accessibility statement, privacy policy, advocacy disclaimer */}
        <Box
          sx={{
            borderTop: `1px solid ${lineLight}`,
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
            <Link component={RouterLink} to="/accessibility" sx={{ ...linkSx, color: mint, fontWeight: 600, fontSize: '0.9375rem' }}>
              הצהרת נגישות
            </Link>
            <Link component={RouterLink} to="/privacy" sx={{ ...linkSx, color: mint, fontWeight: 600, fontSize: '0.9375rem' }}>
              מדיניות פרטיות
            </Link>
            <Typography component="span" sx={metaSx}>
              © {year} {contact.name}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

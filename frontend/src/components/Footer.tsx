import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { contact, help, legal } from '../content/site'
import { greenDeep, mint, lineLight } from '../theme/theme'
import Logo from './Logo'

const linkSx = {
  color: 'rgba(255,255,255,0.86)',
  fontSize: '0.95rem',
  fontWeight: 600,
  '&:hover': { color: mint },
}

const iconSx = { color: 'rgba(255,255,255,0.78)', '&:hover': { color: mint } }

const metaSx = { fontSize: '0.82rem', color: 'rgba(255,255,255,0.8)' }

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <Box component="footer" sx={{ bgcolor: greenDeep, color: '#fff', pt: { xs: 4, md: 4.5 }, pb: { xs: 1, md: 1 } }}>
      <Container>
        {/* brand + the two things that convert: phone and WhatsApp */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 2, md: 3 },
            pb: 2.5,
          }}
        >
          <Logo />
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, md: 2.5 } }}>
            <Link href={contact.phoneHref} sx={linkSx}>{contact.phoneDisplay}</Link>
            <Link href={contact.emailHref} sx={linkSx}>{contact.email}</Link>
            <Box sx={{ display: 'flex', mx: -0.5 }}>
              <IconButton size="small" href={contact.whatsappHref} target="_blank" rel="noopener" aria-label="וואטסאפ" sx={iconSx}>
                <WhatsAppIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" href={contact.facebook} target="_blank" rel="noopener" aria-label="פייסבוק" sx={iconSx}>
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" href={contact.instagram} target="_blank" rel="noopener" aria-label="אינסטגרם" sx={iconSx}>
                <InstagramIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* crisis line — kept because of who this site is for */}
        <Typography sx={{ ...metaSx, pb: 2.5, lineHeight: 1.7 }}>
          {help.text}
          {' · '}
          <Link href={`tel:${help.women}`} sx={{ color: mint, fontWeight: 700 }}>{help.women}</Link>
          {' (לנשים) · '}
          <Link href={`tel:${help.men}`} sx={{ color: mint, fontWeight: 700 }}>{help.men}</Link>
          {' (לגברים)'}
        </Typography>

        {/* required by law: accessibility statement, privacy policy, advocacy disclaimer */}
        <Box
          sx={{
            borderTop: `1px solid ${lineLight}`,
            py: 2.5,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 1.25, md: 2 },
          }}
        >
          <Typography sx={{ ...metaSx, lineHeight: 1.7, maxWidth: 620 }}>
            {legal}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.25 }}>
            <Link component={RouterLink} to="/accessibility" sx={{ color: mint, fontWeight: 700, fontSize: '0.86rem' }}>
              הצהרת נגישות
            </Link>
            <Box aria-hidden sx={{ width: '1px', height: 13, bgcolor: 'rgba(255,255,255,0.35)' }} />
            <Link component={RouterLink} to="/privacy" sx={{ color: mint, fontWeight: 700, fontSize: '0.86rem' }}>
              מדיניות פרטיות
            </Link>
            <Box aria-hidden sx={{ width: '1px', height: 13, bgcolor: 'rgba(255,255,255,0.35)' }} />
            <Typography component="span" sx={metaSx}>
              © {year} {contact.name}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

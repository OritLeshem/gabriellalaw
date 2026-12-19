import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { home } from '../content/site'
import { green, greenSoft, lineC, sectionPy, textMax } from '../theme/theme'
import signing from '../assets/signing.webp'
import courthouse from '../assets/courthouse.webp'
import claim from '../assets/claim.webp'

const imgs: Record<string, string> = { signing, courthouse, claim }

/** three editorial cards that open the matching panel on /practice */
export default function PracticePreview() {
  const { title, lead, items, linkLabel } = home.practicePreview
  return (
    <Box component="section" aria-labelledby="practice-preview-title" sx={{ py: sectionPy }}>
      <Container>
        <Typography id="practice-preview-title" variant="h2" sx={{ color: green, mb: 2.5 }}>
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: textMax, mb: { xs: 4, md: 6 } }}>{lead}</Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 4, md: 4.5 },
          }}
        >
          {items.map((it) => (
            <Box
              key={it.title}
              component={RouterLink}
              to={it.to}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                color: 'inherit',
                borderBottom: `1px solid ${lineC}`,
                pb: 3,
                transition: 'opacity .25s',
                '&:hover img': { opacity: 0.92 },
                '&:hover .preview-link': { color: green },
              }}
            >
              <Box
                component="img"
                src={imgs[it.image]}
                alt={it.alt}
                loading="lazy"
                width={600}
                height={400}
                sx={{
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '3 / 2',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  display: 'block',
                  mb: 2.5,
                  transition: 'opacity .25s',
                }}
              />
              <Typography variant="h3" component="h3" sx={{ color: green, mb: 1.5, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
                {it.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 2.5 }}>{it.body}</Typography>
              {/* pushed to the foot so the links line up across the three cards */}
              <Box
                className="preview-link"
                sx={{
                  mt: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  color: greenSoft,
                  fontWeight: 600,
                  transition: 'color .25s',
                }}
              >
                {linkLabel}
                <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

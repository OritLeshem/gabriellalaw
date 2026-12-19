import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { notFound } from '../content/site'
import { green, greenSoft, sectionPy, textMax } from '../theme/theme'

/** any address that is not one of the site's pages. Type only, on the page's
 *  own cream - a photograph here would suggest the visitor had arrived
 *  somewhere, and they have not. */
export default function NotFound() {
  return (
    <Box
      component="section"
      sx={{
        py: sectionPy,
        minHeight: { xs: 380, md: 460 },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container>
        <Box sx={{ maxWidth: textMax }}>
          <Typography variant="h1" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
            {notFound.title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', mb: { xs: 3.5, md: 5 } }}>
            {notFound.body}
          </Typography>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              minHeight: 44,
              color: green,
              fontWeight: 600,
              fontSize: '1.0625rem',
              '&:hover': { color: greenSoft },
            }}
          >
            {notFound.linkLabel}
            <ArrowBackIcon sx={{ fontSize: 18 }} aria-hidden />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { green } from '../theme/theme'

/** closing quote band - statement only, no call button */
export default function CtaBand({ text }: { text: string }) {
  return (
    <Box sx={{ bgcolor: green, color: '#fff', py: { xs: 6, md: 8 } }}>
      <Container>
        <Typography
          variant="h3"
          sx={{ fontWeight: 700, lineHeight: 1.45, textAlign: 'center', maxWidth: 880, mx: 'auto' }}
        >
          {text}
        </Typography>
      </Container>
    </Box>
  )
}

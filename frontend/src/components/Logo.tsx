import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { contact } from '../content/site'
import { fonts } from '../theme/theme'

export default function Logo({ color = '#fff' }: { color?: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color }}>
      {/* 'start' is the RIGHT edge in RTL; 'end' put the role line on the left */}
      <Box sx={{ textAlign: 'start', lineHeight: 1.1 }}>
        <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.02rem', md: '1.15rem' }, lineHeight: 1.15 }}>
          {contact.name}
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: '0.78rem', md: '0.86rem' },
            lineHeight: 1.15,
            letterSpacing: '0.2em',
            // letter-spacing leaves a trailing gap after the last letter, which in
            // RTL lands on the right; pull it back so both lines end flush
            marginInlineStart: '-0.2em',
            opacity: 0.8,
          }}
        >
          {contact.role}
        </Typography>
      </Box>
      <Box sx={{ width: '1px', height: 34, bgcolor: 'currentColor', opacity: 0.35 }} />
      <Box
        dir="ltr"
        sx={{
          fontFamily: fonts.serif,
          fontSize: { xs: '1.5rem', md: '1.75rem' },
          lineHeight: 1,
          letterSpacing: '-0.02em',
          display: 'flex',
          alignItems: 'baseline',
        }}
      >
        G
        <Box component="span" sx={{ fontSize: '0.78em', marginInlineStart: '-0.1em', mt: '0.18em' }}>
          L
        </Box>
      </Box>
    </Box>
  )
}

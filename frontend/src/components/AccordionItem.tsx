import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import Typography from '@mui/material/Typography'
import { green, lineC } from '../theme/theme'

/** one accordion row, shared by the practice areas and the FAQ so both behave
 *  and read the same way. The heading level is the caller's choice, keeping
 *  each page's outline correct. */
export default function AccordionItem({
  id,
  title,
  open,
  onToggle,
  headingComponent = 'h3',
  children,
}: {
  id: string
  title: string
  open: boolean
  onToggle: () => void
  headingComponent?: 'h2' | 'h3'
  children: ReactNode
}) {
  const panelId = `${id}-panel`
  const buttonId = `${id}-button`
  return (
    <Box id={id} sx={{ borderBottom: `1px solid ${lineC}` }}>
      <Typography component={headingComponent} sx={{ m: 0 }}>
        <Box
          component="button"
          type="button"
          id={buttonId}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          sx={{
            all: 'unset',
            boxSizing: 'border-box',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            width: '100%',
            minHeight: 44,
            py: { xs: 2.25, md: 2.75 },
            color: green,
            fontSize: { xs: '1.0625rem', md: '1.25rem' },
            fontWeight: 600,
            lineHeight: 1.35,
            '&:focus-visible': { outline: '3px solid currentColor', outlineOffset: '2px' },
          }}
        >
          <Box component="span">{title}</Box>
          {/* plus that loses its upright when the row opens */}
          <Box aria-hidden sx={{ position: 'relative', width: 16, height: 16, flexShrink: 0 }}>
            <Box sx={{ position: 'absolute', top: '50%', left: 0, width: 16, height: '2px', mt: '-1px', bgcolor: 'currentColor' }} />
            <Box
              sx={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: '2px',
                height: 16,
                ml: '-1px',
                bgcolor: 'currentColor',
                transform: open ? 'scaleY(0)' : 'scaleY(1)',
                transition: 'transform .25s ease',
              }}
            />
          </Box>
        </Box>
      </Typography>
      <Collapse in={open} timeout={300} unmountOnExit>
        <Box id={panelId} role="region" aria-labelledby={buttonId} sx={{ pb: { xs: 3, md: 3.5 } }}>
          {children}
        </Box>
      </Collapse>
    </Box>
  )
}

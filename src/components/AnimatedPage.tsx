import { motion } from 'framer-motion'
import { Box } from '@mui/material'
import type { PropsWithChildren } from 'react'

const MotionBox = motion.create(Box)

export function AnimatedPage({ children }: PropsWithChildren) {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      sx={{ width: '100%' }}
    >
      {children}
    </MotionBox>
  )
}

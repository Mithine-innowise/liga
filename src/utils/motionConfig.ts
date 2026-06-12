import type { Transition } from 'framer-motion'

export const fadeTransition: Transition = {
  duration: 0.25,
  ease: 'easeOut',
}

export const fadeUpTransition: Transition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1],
}

export const imageCrossfadeTransition: Transition = {
  duration: 0.2,
  ease: 'easeInOut',
}

export const staggerDelay = (index: number, reducedMotion: boolean) =>
  reducedMotion ? 0 : index * 0.04

import type { Attachment } from 'svelte/attachments'

import { motion, reducedMotion } from './gsap.ts'

interface RevealOptions {
  /**
   * Which children rise; the element itself when omitted.
   */
  readonly selector?: string
  readonly stagger?: number
  readonly y?: number
  readonly delay?: number
}

/**
 * Lets an element, or the children `selector` picks, come up into place the
 * first time it scrolls into view, and then stay.
 */
export function reveal(
  options: RevealOptions = {},
): Attachment<HTMLElement> {
  const { selector, stagger = 0.08, y = 28, delay = 0 } = options
  return (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const targets = selector ? node.querySelectorAll(selector) : node
    const tween = gsap.from(targets, {
      opacity: 0,
      y,
      duration: 1.1,
      delay,
      stagger,
      ease: 'expo.out',
      scrollTrigger: { trigger: node, start: 'top 86%', once: true },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }
}

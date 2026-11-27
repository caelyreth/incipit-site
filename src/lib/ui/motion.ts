import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Attachment } from 'svelte/attachments'

let registered = false

function ensurePlugins() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
}

function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface MotionOptions {
  y?: number
  duration?: number
  stagger?: number
  scale?: number
}

/**
 * Staggers an above-the-fold container's child elements gently into place.
 */
export function staggerIn(
  selector: string,
  options: MotionOptions = {},
): Attachment {
  return (node) => {
    if (prefersReducedMotion()) return
    ensurePlugins()
    const ctx = gsap.context(() => {
      const targets = node.querySelectorAll(selector)
      if (targets.length === 0) return
      gsap.from(targets, {
        y: options.y ?? 14,
        opacity: 0,
        duration: options.duration ?? 0.48,
        stagger: options.stagger ?? 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, node)
    return () => {
      ctx.revert()
    }
  }
}

/**
 * Reveals a single block once as it enters the viewport.
 */
export function scrollReveal(options: MotionOptions = {}): Attachment {
  return (node) => {
    if (prefersReducedMotion()) return
    ensurePlugins()
    const ctx = gsap.context(() => {
      gsap.from(node, {
        y: options.y ?? 16,
        scale: options.scale ?? 1,
        opacity: 0,
        duration: options.duration ?? 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
      })
    }, node)
    return () => {
      ctx.revert()
    }
  }
}

/**
 * Staggers matching descendant elements once when the container scrolls
 * into view.
 */
export function scrollStagger(
  selector: string,
  options: MotionOptions = {},
): Attachment {
  return (node) => {
    if (prefersReducedMotion()) return
    ensurePlugins()
    const ctx = gsap.context(() => {
      const targets = node.querySelectorAll(selector)
      if (targets.length === 0) return
      gsap.from(targets, {
        y: options.y ?? 14,
        opacity: 0,
        duration: options.duration ?? 0.46,
        stagger: options.stagger ?? 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: node,
          start: 'top 88%',
          once: true,
        },
      })
    }, node)
    return () => {
      ctx.revert()
    }
  }
}

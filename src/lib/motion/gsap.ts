import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

let registered = false

/**
 * GSAP with the plugins the site uses, registered once, in the browser.
 */
export function motion() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin)
    gsap.defaults({ ease: 'expo.out', duration: 0.9 })
    registered = true
  }
  return { gsap, ScrollTrigger, SplitText, Flip, DrawSVGPlugin }
}

export function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}

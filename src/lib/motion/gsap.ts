import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

let registered = false

/**
 * GSAP with the plugins the site uses, registered once, in the browser.
 */
export function motion() {
  if (!registered) {
    gsap.registerPlugin(
      ScrollTrigger,
      SplitText,
      Flip,
      DrawSVGPlugin,
      ScrambleTextPlugin,
    )
    gsap.defaults({ ease: 'expo.out', duration: 0.9 })
    // Keep real time: an entrance lands when it should, even after a slow
    // frame, rather than stretching to make up every one.
    gsap.ticker.lagSmoothing(0)
    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh()
    })
    registered = true
  }
  return { gsap, ScrollTrigger, SplitText, Flip, DrawSVGPlugin }
}

export function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}

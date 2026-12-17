import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function gsapAnimations() {
  gsap.registerPlugin(ScrollTrigger)

  gsap.from(".carte-entree", {
    opacity: 0,
    y: 60,
    scale: 0.92,
    duration: 3,
    ease: "power3.out",
  })

  gsap.from(".carte", {
    x: -300,
    opacity: 0,
    rotation: -15,
    duration: 1,
    stagger: 0.2,
    scrollTrigger: {
      trigger: "#section-cartes",
      start: "top 66%",
      end: "bottom 33%",
      toggleActions: "play none none reverse",
    },
  })
}
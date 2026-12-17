import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function gsapAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".carte-entree", {
    opacity: 0,
    y: 60,
    scale: 0.92,
    duration: 3,
    ease: "power3.out",
  });

  gsap.from(".carte-concept", {
    opacity: 0,
    y: 60,
    scale: 0.92,
    filter: "blur(8px)",
    duration: 1.2,
    ease: "power3.out",
  });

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
  });

  gsap.from(".carte-controle", {
    x: 220,
    y: 35,
    opacity: 0,
    scale: 0.88,
    duration: 0.9,
    stagger: 0.18,
    ease: "back.out(1.4)",
    scrollTrigger: {
      trigger: "#section-controles",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });

  const progressionNiveaux = document.querySelector("#progression-niveaux");
  const niveaux = document.querySelector("#niveaux");

  if (progressionNiveaux && niveaux) {
    gsap.set(progressionNiveaux, { width: "0%" });
    gsap.to(progressionNiveaux, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: niveaux,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        
      },
    });
  }
}

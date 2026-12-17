import './style.css'
import { gsapAnimations } from "./gsap.js"
import "./contact.js"

const btnLecture = document.querySelector("#btn-lecture")
const musique = document.querySelector("#musique")
const interrupteur = document.querySelector(".theme-controller")
const boutonJouer = document.querySelector("#bouton-jouer")
const sonSurvol = document.querySelector("#son-survol")
const sonClic = document.querySelector("#son-clic")
const themeSauvegarde = localStorage.getItem("interrupteur")

gsapAnimations()

musique.volume = 0.1

function basculerSon() {
  if (musique.paused) {
    musique.play()
    btnLecture.innerHTML = '<span class="icon-volume-2"></span>'
  } else {
    musique.pause()
    btnLecture.innerHTML = '<span class="icon-volume-x"></span>'
  }
}

btnLecture.addEventListener("click", basculerSon)

sonSurvol.volume = 1
boutonJouer.addEventListener("pointerenter", () => {
  sonSurvol.currentTime = 0
  sonSurvol.play().catch(() => {})
})
sonClic.volume = 0.6
boutonJouer.addEventListener("click", (event) => {
  event.preventDefault()
  sonClic.currentTime = 0
  sonClic.addEventListener("ended", () => {
    window.location.href = boutonJouer.href
  }, { once: true })
  sonClic.play().catch(() => {
    window.location.href = boutonJouer.href
  })
})


if (themeSauvegarde === "lofi") {
  interrupteur.checked = true
  document.documentElement.setAttribute("data-theme", "lofi")
} else {
  interrupteur.checked = false
  document.documentElement.setAttribute("data-theme", "synthwave")
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    document.documentElement.setAttribute("data-theme", "lofi")
    localStorage.setItem("interrupteur", "lofi")
  } else {
    document.documentElement.setAttribute("data-theme", "synthwave")
    localStorage.setItem("interrupteur", "synthwave")
  }
})




import './style.css'
import { gsapAnimations } from "./gsap.js"

const btnLecture = document.querySelector("#btn-lecture")
const musique = document.querySelector("#musique")
const interrupteur = document.querySelector(".theme-controller")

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


interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('interrupteur', 'lofi')
  } else {
    localStorage.setItem('interrupteur', 'synthwave')
  }
})

if (localStorage.getItem('interrupteur') === 'lofi') {
  interrupteur.checked = true
} 
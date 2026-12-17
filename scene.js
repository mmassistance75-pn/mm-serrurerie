// Mouvements du site. Sans ce fichier, tout reste lisible.
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches
const surgir = document.querySelectorAll('[data-vue]')
const guet = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { x.target.classList.remove('attente'); guet.unobserve(x.target) } }), { threshold: 0.2 })
surgir.forEach((x) => { if (!calme && x.getBoundingClientRect().top > innerHeight) { x.classList.add('attente'); guet.observe(x) } })
const etapes = [...document.querySelectorAll('.etape')], vues = [...document.querySelectorAll('.cadre img')]
const appel = document.querySelector('.appel'), fondAppel = document.querySelector('.appel>img')
let prevu = false
const suivre = () => {
  prevu = false
  if (etapes.length) {
    const n = Math.max(1, etapes.filter((x) => x.getBoundingClientRect().top < innerHeight * 0.66).length)
    etapes.forEach((x, i) => x.classList.toggle('active', i === n - 1))
    vues.forEach((x, i) => x.classList.toggle('montree', i < n))
  }
  if (fondAppel && !calme) { const b = appel.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) fondAppel.style.transform = `translateY(${((b.top / innerHeight) * -14).toFixed(1)}%)` }
}
addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suivre) } }, { passive: true })
addEventListener('resize', suivre); suivre()

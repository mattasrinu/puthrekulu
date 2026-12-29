const english={}; document.querySelectorAll('[data-t]').forEach(el=>english[el.dataset.t]=el.textContent.replace(/\s+/g,' ').trim()); Object.assign(english,{hero:'A legacy in every layer.',mute:'Mute sound',inquiry:'Hello! Could you share the available varieties and prices for Atreyapuram Putharekulu?'});translations.en=english;
let lang='en';try{const stored=localStorage.getItem('heritage-lang');if(translations[stored])lang=stored}catch{}
const video=document.querySelector('video'),sound=document.getElementById('sound'),play=document.getElementById('play');
function updateSound(){sound.setAttribute('aria-pressed',String(!video.muted));sound.replaceChildren(document.createTextNode((video.muted?'🔇 ':'🔊 ')+translations[lang][video.muted?'unmute':'mute']));}
const whatsappNumber = '919014932243';
const contact = document.getElementById('contact');
function updateContact() {
  if (!whatsappNumber) return;
  contact.href = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(translations[lang].inquiry);
  contact.hidden = false;
}
function setLanguage(l){lang=l;updateContact();document.documentElement.lang=l;document.querySelectorAll('[data-t]').forEach(e=>{const v=translations[l][e.dataset.t];if(l==="en" && e.dataset.t==="hero"){const accent=document.createElement("em");accent.textContent="every layer.";e.replaceChildren("A legacy in",document.createElement("br"),accent)}else if(v)e.textContent=v});document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));updateSound();try{localStorage.setItem('heritage-lang',l)}catch{}}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
sound.addEventListener('click',()=>{video.muted=!video.muted;video.play().catch(()=>{});updateSound()});video.addEventListener('volumechange',updateSound);
play.addEventListener('click',()=>video.play().catch(()=>{}));video.addEventListener('play',()=>play.hidden=true);video.addEventListener('pause',()=>play.hidden=false);video.addEventListener('error',()=>play.hidden=false);

setLanguage(lang);video.muted=true;video.play().catch(()=>{play.hidden=false});

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const storyObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      storyObserver.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.story .section-intro, .story-grid article, .story-feature')
    .forEach(item => storyObserver.observe(item));
}

document.querySelector('.hero-actions .primary').addEventListener('click', () => {
  video.play().catch(() => { play.hidden = false; });
});

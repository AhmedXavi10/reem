import './style.css';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <main class="scene" aria-label="A letter for Reem">
    <div class="stars" aria-hidden="true"></div>
    <span class="intro-mark" aria-hidden="true">R</span>
    <span class="date-year" aria-hidden="true">2027?</span>
    <button class="envelope" type="button" aria-label="Open the letter for Reem">
      <span class="envelope-back"></span>
      <span class="letter" aria-live="polite" aria-hidden="true">
        <span class="letter-content">
          <span class="dear">Dear Reem,</span>
          <span class="message">reem ma nkthbouch eli ett haja behiya sartli fi 2026 w ma nkdbouch enk tofla mhlek ama zeda ma ngoulouch enk m3souma mel l8alt ett amlti amla eli hiya enk habit trj faza eli eni makontch 9asdha w fi kol mara men bad heki tml hajat w tarf eni ki narhfa nt8achche menha ama nt8ada aleha just ala 5ater maniche hab n5srk w wslna barcha arket ala chy heda</span>
          <span class="message">ama el faza le5ra eli amltha hiya 9otra le5ra f kes w eli ett n9oulha awl mara wj3tni beha ma bayntch hata haja mara eni mwjou3 menk wla haja 5ater rajl ama ett chadtni b skina w kol mara tdz feha aa reem layamet eli feto ma njmtch nhki lehi f barcha hajet w barcha machkl w eli kont eni ntsrf bech nhki maak ma nkdbch wlait nhbch nklmk alch 5ater kol ma eni njji nabthlk wla nhz alik nhkiow ma nhbch ala haja whda ma nhbch nouj3k b kelma 5ater t3z aliya</span>
          <span class="message">w ett arfa 3aks eli ett amlto nawdo wj3tk mara ay mouch b 9sd ama 93dt ndawi 3aksk ett kol mara touj3 w taml eni amlt just heda brka narch alh jet fi mo5o 9olt nd5mha barka (bara chayt mofid hhhh) el 3am de5l w ma habitch no5rj meno b haja 5aybna amlha eni ma 88lotch ama mislch nzid ntayh men rouh w ett arfa eli tayht barcha ama mislch smhni kan nhar wj3tk wla 8achchetk w nchalh 3amk mabrouk w khow (w ma tgoulch el faza hedi amlha el 8iri wras omi ya ett awl whda nt3b jortk yua 5ra w eni ne5dm fi haja tefha hedi )</span>
          <span class="signature">(kol 3am w ett b5ir nchal h)</span>
        </span>
      </span>
      <span class="envelope-front">
        <span class="fold fold-left"></span>
        <span class="fold fold-right"></span>
        <span class="fold fold-bottom"></span>
      </span>
      <span class="seal" aria-hidden="true"><span>R</span></span>
      <span class="dust-layer" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span><span></span><span></span>
      </span>
    </button>

    <p class="hint"><span>hel jwbk</span></p>

    <button class="close" type="button" aria-label="Close the letter">
      <span>Close</span>
    </button>
  </main>
`;

const scene = document.querySelector<HTMLElement>('.scene')!;
const envelope = document.querySelector<HTMLButtonElement>('.envelope')!;
const letter = document.querySelector<HTMLElement>('.letter')!;
const closeButton = document.querySelector<HTMLButtonElement>('.close')!;
const hint = document.querySelector<HTMLElement>('.hint')!;

envelope.disabled = true;
requestAnimationFrame(() => scene.classList.add('is-ready'));
window.setTimeout(() => {
  scene.classList.add('can-open');
  envelope.disabled = false;
}, 3100);

function openLetter() {
  if (scene.classList.contains('is-opening') || scene.classList.contains('is-open')) return;
  scene.classList.add('is-open');
  envelope.setAttribute('aria-label', 'Letter open');
  letter.setAttribute('aria-hidden', 'false');
  hint.classList.add('is-hidden');
  closeButton.setAttribute('tabindex', '0');
}

function closeLetter() {
  scene.classList.remove('is-open');
  envelope.setAttribute('aria-label', 'Open the letter for Reem');
  letter.setAttribute('aria-hidden', 'true');
  hint.classList.remove('is-hidden');
  closeButton.setAttribute('tabindex', '-1');
  envelope.focus();
}

envelope.addEventListener('click', openLetter);
closeButton.addEventListener('click', closeLetter);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && scene.classList.contains('is-open')) {
    closeLetter();
  }
});

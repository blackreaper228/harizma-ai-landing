const modelCards = document.querySelector('#model-cards');
const modelData = {
  text: [
    ['ChatGPT','imgImage-11492.webp','pink',['Тексты','Документы','Анализ','Программирование']],
    ['Claude','imgImage1-11492.webp','orange',['Тексты','Документы','Анализ','Программирование','Сложные задачи']]
  ],
  images: [
    ['Nano Banana','imgImage29-11492.webp','pink',['Изображения','Редактирование','Идеи']],
    ['ChatGPT','imgImage-11492.webp','purple',['Изображения','Иллюстрации']]
  ],
  video: [
    ['Veo','imgImage29-11492.webp','purple',['Видео','Сцены']],
    ['Kling','imgImage2-11492.webp','orange',['Видео','Анимация']]
  ],
  audio: [
    ['ElevenLabs','imgImage1-11492.webp','orange',['Голос','Озвучка']],
    ['Музыка','imgImage2-11492.webp','pink',['Аудио','Композиции']]
  ]
};
function renderModels(type) {
  if (!modelCards) return;
  modelCards.replaceChildren(...modelData[type].map(([name,icon,color,tags,glows]) => {
    const card = document.createElement('article');
    card.className = color;
    if (glows) {
      card.classList.add('model-design');
      card.style.setProperty('--model-glow', `url("assets/${glows[0]}")`);
      card.style.setProperty('--model-highlight', `url("assets/${glows[1]}")`);
    }
    const logo = document.createElement('span');
    logo.className = 'model-logo ' + name.toLowerCase().replace(/[^a-z]/g,'');
    for (const [path, crop] of typeof icon === 'string' ? [[icon]] : icon) {
      const image = document.createElement('img');
      image.src = 'assets/' + path;
      image.alt = '';
      if (crop) {
        const layer = document.createElement('span');
        layer.className = 'model-logo-layer ' + crop;
        layer.append(image);
        logo.append(layer);
      } else {
        logo.append(image);
      }
    }
    const copy = document.createElement('div');
    copy.className = 'model-copy';
    const heading = document.createElement('h3');
    heading.textContent = name;
    const tagList = document.createElement('div');
    tagList.className = 'model-tags';
    tags.forEach(tag => { const chip=document.createElement('span'); chip.textContent=tag; tagList.append(chip); });
    copy.append(heading,tagList);
    card.append(logo,copy);
    return card;
  }));
}
renderModels('text');
document.querySelectorAll('[data-model]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-model]').forEach(tab => {
    tab.classList.toggle('active',tab===button);
    tab.setAttribute('aria-selected',String(tab===button));
  });
  renderModels(button.dataset.model);
}));
const moreButton = document.querySelector('#model-more');
const moreModels = document.querySelector('#more-models');
const extraModels = ['Grok','Perplexity','Nano Banana','Veo','Kling','ElevenLabs'];
if (moreButton && moreModels) {
  moreModels.replaceChildren(...extraModels.map(name => {
    const card=document.createElement('article');
    const icon=document.createElement('b'); icon.className='extra-model-mark'; icon.textContent=name[0];
    const title=document.createElement('span'); title.textContent=name;
    card.append(icon,title); return card;
  }));
  moreButton.addEventListener('click',() => {
    const expanded=moreButton.getAttribute('aria-expanded')==='true';
    moreButton.setAttribute('aria-expanded',String(!expanded));
    moreButton.firstChild.textContent=expanded?'Показать все модели ':'Скрыть модели ';
    moreModels.hidden=expanded;
  });
}
const agentTrack = document.querySelector('#agent-track');
document.querySelector('#agents-prev')?.addEventListener('click', () => agentTrack.scrollBy({left: -agentTrack.clientWidth * .55, behavior: 'smooth'}));
document.querySelector('#agents-next')?.addEventListener('click', () => agentTrack.scrollBy({left: agentTrack.clientWidth * .55, behavior: 'smooth'}));
document.querySelectorAll('[data-agent-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-agent-filter]').forEach(tab => {
    tab.classList.toggle('active', tab === button);
    if (tab.hasAttribute('aria-pressed')) tab.setAttribute('aria-pressed', String(tab === button));
  });
  agentTrack.scrollTo({left: button.dataset.agentFilter === 'work' ? agentTrack.scrollWidth : 0, behavior: 'smooth'});
}));

// Keep the left sphere as a full, unmasked background image. On compact grids,
// place it after the cards so it never sits under their copy.
const courseSection = document.querySelector('.f-course');
const courseOrb = courseSection?.querySelector('.f-course-orb-left');
const firstCourseCard = courseSection?.querySelector('.course-selection');
function positionCourseOrb() {
  if (!courseSection || !courseOrb || !firstCourseCard) return;
  const sectionTop = courseSection.getBoundingClientRect().top;
  const firstCard = firstCourseCard.getBoundingClientRect();
  const firstText = firstCourseCard.querySelector('p')?.getBoundingClientRect();
  if (window.innerWidth <= 1400) {
    const gridBottom = courseSection.querySelector('.f-course-grid').getBoundingClientRect().bottom;
    const orbTop = gridBottom + 20;
    courseOrb.style.setProperty('--course-orb-top', `${orbTop - sectionTop}px`);
    return;
  }
  const orbTop = (firstText?.bottom ?? firstCard.top) - 95;
  courseOrb.style.setProperty('--course-orb-top', `${orbTop - sectionTop}px`);
  const orbWidth = parseFloat(getComputedStyle(courseOrb).width);
  const textLeft = firstText?.left ?? firstCard.left;
  courseOrb.style.setProperty('--course-orb-left', `${textLeft - courseSection.getBoundingClientRect().left - orbWidth * .72 - 20}px`);
}
window.addEventListener('resize', positionCourseOrb);
window.addEventListener('load', positionCourseOrb);
positionCourseOrb();

const courseArt = document.querySelector('.f-course-art');
const courseRing = courseArt?.querySelector('.f-course-ring');
const orbitLabels = courseArt?.querySelectorAll(':scope > span');
if (courseRing && orbitLabels.length === 3) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themedItems = [...courseArt.querySelectorAll('[data-orbit-angle]')];
  if (themedItems.length || !reducedMotion.matches) {
    const legacyPhases = [-2.2, -.1, 2];
    const items = (themedItems.length ? themedItems : [...orbitLabels]).map((element, index) => ({
      element,
      phase: Number(element.dataset.orbitAngle ?? legacyPhases[index]),
      inner: element.dataset.orbitRing === 'inner',
    }));
    let outerRadius;
    let innerRadius;
    let start = performance.now();
    let frame;

    function drawOrbit(turn) {
      items.forEach(({ element, phase, inner }) => {
        const angle = turn + phase;
        const radius = inner ? innerRadius : outerRadius;
        element.style.transform = `translate(-50%, -50%) translate(${(Math.cos(angle) * radius).toFixed(2)}px, ${(Math.sin(angle) * radius).toFixed(2)}px)`;
      });
    }

    function measureOrbit() {
      const centerX = courseRing.offsetLeft + courseRing.offsetWidth / 2;
      const centerY = courseRing.offsetTop + courseRing.offsetHeight / 2;
      outerRadius = (courseRing.offsetWidth - 1) / 2;
      const innerInset = parseFloat(getComputedStyle(courseRing, '::after').top) || 0;
      innerRadius = outerRadius - innerInset - 1;
      items.forEach(({ element }) => {
        element.style.inset = `${centerY}px auto auto ${centerX}px`;
      });
      if (reducedMotion.matches) drawOrbit(0);
    }

    function animateOrbit(now) {
      drawOrbit((now - start) * (Math.PI * 2 / 24000));
      frame = requestAnimationFrame(animateOrbit);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      start = performance.now();
      drawOrbit(0);
      if (!reducedMotion.matches) frame = requestAnimationFrame(animateOrbit);
    }

    measureOrbit();
    const orbitResize = new ResizeObserver(measureOrbit);
    orbitResize.observe(courseArt);
    orbitResize.observe(courseRing);
    reducedMotion.addEventListener('change', syncMotion);
    syncMotion();
  }
}

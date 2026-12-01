const modelAssetFolder = 'models/';
const modelGlows = {
  'violet': ["violet-glow.svg","violet-highlight.svg"],
  'orange': ["orange-glow.svg","orange-highlight.svg"],
  'pink': ["pink-glow.svg","pink-highlight.svg"],
  'banana': ["orange-glow.svg","banana-highlight.svg"],
  'magenta': ["magenta-glow.svg","magenta-highlight.svg"],
  'audio-violet': ["audio-violet-glow.svg","audio-violet-highlight.svg"],
  'video': ["magenta-glow.svg","pink-highlight.svg"],
};
const landingModels = {
  text: [
    ["GPT-5.4 Mini", [["openai.png"]], 'violet', ["Быстрые ответы","Повседневные задачи","Тексты"]],
    ["GPT-5.5", [["openai.png"]], 'violet', ["Исследования","Аналитика","Сложные задачи"]],
    ["Claude Opus", [["openai.png"],["claude.png","claude-mark"]], 'orange', ["Глубокий анализ","Сложные задачи","Исследования"]],
    ["Claude Sonnet", [["openai.png"],["claude.png","claude-mark"]], 'orange', ["Тексты","Анализ информации","Повседневные задачи"]],
    ["Claude Fable", [["openai.png"],["claude.png","claude-mark"]], 'orange', ["Масштабные проекты","Исследования","Многоэтапные задачи"]],
    ["GPT-5.6", [["openai.png"]], 'violet', ["Тексты","Работа с информацией","Повседневные задачи"]],
    ["GPT-6", [["openai.png"]], 'violet', ["Глубокий анализ","Сложные задачи","Многоэтапные задачи"]],
  ],
  images: [
    ["GPT Image Mini", [["openai.png"]], 'violet', ["Быстрая генерация","Эскизы","Визуальные идеи"]],
    ["GPT Image 1.5", [["openai.png"]], 'violet', ["Генерация","Редактирование","Реализм"]],
    ["FLUX: редактор", [["logo-base.png"],["flux.png","flux-mark"]], 'pink', ["Редактирование","Объекты","Фон"]],
    ["Nano Banana", [["nano-banana.png","banana-photo"]], 'banana', ["Персонажи","Редактирование","Единый образ"]],
    ["Seedream", [["logo-base.png"],["seedream.png","seedream-mark"]], 'pink', ["Детализация","Генерация","Концепт-арт"]],
    ["Ideogram V3", [["logo-base.png"],["logo-strip.png","ideogram-mark"]], 'magenta', ["Текст на изображении","Постеры","Логотипы"]],
  ],
  audio: [
    ["Kokoro", [["logo-base.png"],["kokoro.png","kokoro-mark"]], 'audio-violet', ["Озвучка текста","Английский язык","Синтез речи"]],
    ["Eleven v3", [["logo-base.png"],["logo-strip.png","eleven-mark"]], 'magenta', ["Живая речь","Диалоги","70+ языков"]],
    ["MiniMax Music", [["logo-base.png"],["logo-strip.png","minimax-mark"]], 'orange', ["Музыка","Вокал","Песни по описанию"]],
    ["Cassette", [["logo-base.png"],["cassette.png","cassette-mark"]], 'audio-violet', ["Музыка","Звуковые эффекты","По описанию"]],
  ],
  video: [
    ["Veo 3.1", [["logo-base.png"],["veo.png","veo-mark"]], 'video', ["Реалистичное видео","Звук","Движение"]],
    ["Veo 3.1 Lite", [["logo-base.png"],["veo.png","veo-mark"]], 'video', ["Быстрая генерация","Видео со звуком","Из текста и фото"]],
    ["Kling 3.0 Pro", [["logo-base.png"],["kling.png","kling-mark"]], 'pink', ["Несколько сцен","Единый сюжет","Генерация видео"]],
    ["Pika Pikaframes", [["logo-base.png"],["pika.png","pika-mark"]], 'video', ["Анимация","Оживление фото","Видеопереходы"]],
    ["Seedance 2.0", [["logo-base.png"],["seedance.png","seedance-mark"]], 'video', ["Видео из фото","Управление образом","Управление движением"]],
  ],
};

for (const [category, cards] of Object.entries(landingModels)) {
  modelData[category] = cards.map(([name, layers, glow, tags]) => [
    name,
    layers.map(([file, crop]) => [modelAssetFolder + file, crop]),
    '',
    tags,
    modelGlows[glow].map(file => modelAssetFolder + file),
  ]);
}

modelData.agents = [
  ['Репетитор английского', 'figma-2-imgContainer.png', 'purple', ['Обучение']],
  ['Фитнес-тренер', 'figma-2-imgContainer1.png', 'orange', ['Тренировки']],
  ['Карьерный консультант', 'figma-2-imgContainer2.png', 'pink', ['Карьера']],
  ['Создатель аватаров', 'figma-2-imgContainer4.png', 'purple', ['Изображения']]
];

const modelFormat = document.querySelector('.f-model-tabs');
const landingModelRow = document.querySelector('.landing-model-carousel');
const modelButtons = [...landingModelRow.querySelectorAll('[data-model-step]')];
const reducedLandingMotion = matchMedia('(prefers-reduced-motion: reduce)');
const modelCarouselThreshold = 4;

function prepareLandingModels() {
  const needsCarousel = modelCards.childElementCount > modelCarouselThreshold;
  landingModelRow.classList.toggle('is-carousel', needsCarousel);
  for (const button of modelButtons) button.hidden = !needsCarousel;
  modelCards.scrollLeft = 0;
}
renderModels('text');
prepareLandingModels();

modelFormat.addEventListener('click', event => {
  const button = event.target.closest('[data-model]');
  if (!button) return;
  for (const tab of modelFormat.querySelectorAll('[data-model]')) {
    tab.removeAttribute('aria-selected');
    tab.setAttribute('aria-pressed', String(tab === button));
  }
  prepareLandingModels();
});
document.querySelector('[data-open-agents]').addEventListener('click', () => {
  modelFormat.querySelector('[data-model="agents"]').click();
});
for (const button of modelButtons) {
  button.addEventListener('click', () => {
    const direction = Number(button.dataset.modelStep);
    if (button.hidden) return;
    const limit = modelCards.scrollWidth - modelCards.clientWidth;
    const gap = parseFloat(getComputedStyle(modelCards).columnGap) || 0;
    const step = modelCards.firstElementChild.getBoundingClientRect().width + gap;
    const left = modelCards.scrollLeft;
    let target = left + step * direction;
    if (direction > 0 && left >= limit - 3) target = 0;
    if (direction < 0 && left <= 3) target = limit;
    modelCards.scrollTo({left: target, behavior: reducedLandingMotion.matches ? 'instant' : 'smooth'});
  });
}

const cardIllustrations = document.querySelectorAll('.landing-illustration, .f-course-grid article > img');
if (!reducedLandingMotion.matches) {
  let furthestScroll = window.scrollY;
  const trackScroll = () => { furthestScroll = Math.max(furthestScroll, window.scrollY); };
  const revealIllustrations = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, boundingClientRect} of entries) {
      if (!isIntersecting && boundingClientRect.bottom > 0) continue;
      if (isIntersecting && window.scrollY >= furthestScroll) target.classList.add('illustration-enter');
      revealIllustrations.unobserve(target);
    }
  });
  window.addEventListener('scroll', trackScroll, {passive: true});
  for (const illustration of cardIllustrations) {
    if (illustration.getBoundingClientRect().top >= window.innerHeight) revealIllustrations.observe(illustration);
  }
}

const program = document.querySelector('.landing-program');
const programModules = [...program.querySelectorAll('.program-module')];
const programStage = program.querySelector('.program-stage');
const programArc = program.querySelector('.program-arc path');
const programVideo = document.querySelector('.program-sphere');
const arcLength = programArc.getTotalLength();
const moduleCount = programModules.length;
const orbitSpeed = moduleCount / 56000;
const slideDuration = 720;
const previousSlots = [];
let orbitPosition = programModules.findIndex(module => module.dataset.slot === '0');
let orbitFrame = 0;
let lastOrbitFrame = null;
let programVisible = false;
let moduleSlide = null;
let arcScale;
let arcTop;

function wrapModuleSlot(slot) {
  return ((slot + moduleCount / 2) % moduleCount + moduleCount) % moduleCount - moduleCount / 2;
}

function drawOrbit() {
  for (const [index, module] of programModules.entries()) {
    const slot = wrapModuleSlot(index - orbitPosition);
    const progress = Math.max(0, Math.min(1, .5 + slot * .185));
    const point = programArc.getPointAtLength(progress * arcLength);
    const distance = Math.abs(slot);
    module.style.left = `${point.x * arcScale}px`;
    module.style.top = `${arcTop + point.y * arcScale}px`;
    module.style.setProperty('--module-scale', Math.max(.43, 1 - distance * .22));
    const fade = Math.min(1, Math.max(0, (distance - 1) / 1.5));
    module.style.opacity = distance <= 1 ? 1 - distance * .14 : .86 * (1 - fade * fade * (3 - 2 * fade));
    const nearestSlot = Math.round(slot);
    if (previousSlots[index] === nearestSlot) continue;
    previousSlots[index] = nearestSlot;
    module.dataset.slot = nearestSlot;
    const visible = Math.abs(nearestSlot) <= 2;
    module.tabIndex = visible ? 0 : -1;
    if (nearestSlot === 0) module.setAttribute('aria-current', 'true');
    else module.removeAttribute('aria-current');
    if (!visible) module.setAttribute('aria-hidden', 'true');
    else module.removeAttribute('aria-hidden');
  }
}

function measureOrbit() {
  arcScale = programStage.clientWidth / 1065.55;
  arcTop = programArc.ownerSVGElement.getBoundingClientRect().top - programStage.getBoundingClientRect().top;
  drawOrbit();
}

function orbitDrifts() {
  return programVisible && !program.matches(':has(:focus-visible)');
}

function syncProgramOrbit() {
  if (!reducedLandingMotion.matches && !document.hidden && (moduleSlide || orbitDrifts())) {
    if (!orbitFrame) orbitFrame = requestAnimationFrame(animateProgramOrbit);
  } else {
    cancelAnimationFrame(orbitFrame);
    orbitFrame = 0;
    lastOrbitFrame = null;
  }
}

function animateProgramOrbit(now) {
  orbitFrame = 0;
  const elapsed = lastOrbitFrame === null ? 0 : Math.min(now - lastOrbitFrame, 50);
  lastOrbitFrame = now;
  if (moduleSlide) {
    moduleSlide.elapsed += elapsed;
    const progress = Math.min(1, moduleSlide.elapsed / slideDuration);
    const eased = progress * progress * (3 - 2 * progress);
    orbitPosition = moduleSlide.start + moduleSlide.travel * eased
      + moduleSlide.drift * slideDuration * (progress - eased);
    if (progress === 1) moduleSlide = null;
  } else {
    orbitPosition += elapsed * orbitSpeed;
  }
  orbitPosition %= moduleCount;
  drawOrbit();
  syncProgramOrbit();
}

function showModule(index) {
  if (reducedLandingMotion.matches) {
    orbitPosition = index;
    drawOrbit();
    return;
  }
  moduleSlide = {
    start: orbitPosition,
    travel: wrapModuleSlot(index - orbitPosition),
    drift: orbitDrifts() ? orbitSpeed : 0,
    elapsed: 0,
  };
  syncProgramOrbit();
}

programModules.forEach((module, index) => module.addEventListener('click', () => showModule(index)));
program.addEventListener('focusin', syncProgramOrbit);
program.addEventListener('focusout', () => setTimeout(syncProgramOrbit, 0));
document.addEventListener('visibilitychange', syncProgramOrbit);
function updateProgramVideo(visible) {
  if (!visible || reducedLandingMotion.matches) {
    programVideo.pause();
    return;
  }
  if (!programVideo.getAttribute('src')) programVideo.src = programVideo.dataset.src;
  programVideo.play().catch(() => {});
}
let programVideoVisible = false;
new IntersectionObserver(([entry]) => {
  programVideoVisible = entry.isIntersecting;
  updateProgramVideo(programVideoVisible);
}, {rootMargin:'120px'}).observe(programStage);
reducedLandingMotion.addEventListener('change', () => {
  if (reducedLandingMotion.matches) {
    orbitPosition = Math.round(moduleSlide ? moduleSlide.start + moduleSlide.travel : orbitPosition);
    moduleSlide = null;
    drawOrbit();
  }
  syncProgramOrbit();
  updateProgramVideo(programVideoVisible);
});
new IntersectionObserver(([entry]) => {
  programVisible = entry.isIntersecting;
  syncProgramOrbit();
}).observe(programStage);
measureOrbit();
new ResizeObserver(measureOrbit).observe(programStage);

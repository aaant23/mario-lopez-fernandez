// 1. Edge-to-edge hero heading fit
document.fonts.ready.then(() => {
  document.querySelectorAll('.hero-h1 svg').forEach((svg) => {
    const text = svg.querySelector('text');
    if (text) {
      const box = text.getBBox();
      svg.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`);
    }
  });
});

// 2. Header theme toggle on scroll
const header = document.querySelector('header');
const infoSection = document.querySelector('.info-section');

if (header && infoSection) {
  const headerObserver = new IntersectionObserver(
    ([entry]) => header.classList.toggle('is-light', entry.isIntersecting),
    { rootMargin: '-50px 0px -92% 0px' }
  );

  headerObserver.observe(infoSection);
}

// 3. Full-page section wheel scrolling
const sections = Array.from(document.querySelectorAll('main > section'));
let isScrolling = false;

if (sections.length > 1) {
  window.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) < 10) return;

    e.preventDefault();
    if (isScrolling) return;

    const currentIndex = sections.findIndex(
      (section) => Math.abs(section.getBoundingClientRect().top) < window.innerHeight / 2
    );

    const nextIndex = e.deltaY > 0
      ? Math.min(currentIndex + 1, sections.length - 1)
      : Math.max(currentIndex - 1, 0);

    if (nextIndex !== currentIndex && sections[nextIndex]) {
      isScrolling = true;
      sections[nextIndex].scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        isScrolling = false;
      }, 750);
    }
  }, { passive: false });
}

// 4. Info section tabs
const tabs = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
    panels.forEach((p) => (p.hidden = true));

    tab.setAttribute('aria-selected', 'true');
    const targetPanel = document.getElementById(tab.dataset.target);
    if (targetPanel) {
      targetPanel.hidden = false;
    }
  });
});

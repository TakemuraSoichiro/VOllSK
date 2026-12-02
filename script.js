document.documentElement.classList.add('js');
const revealTargets = document.querySelectorAll('.section-head, .feature, .project-card, .art-piece, .archive-list a, .shop-teaser, .product-row, .product-split, .design-block, .buy-note, .shop-head, .shop-note, .face-title, .face-statement, .face-gallery figure, .face-info, .about-copy, .contact-body, .contact-head, .c-form, .contact-alt');
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}
const cards = document.querySelectorAll('.placeholder');
cards.forEach((card, i) => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX-r.left)/r.width-.5)*8;
    const y = ((e.clientY-r.top)/r.height-.5)*8;
    card.style.transform = `translate(${x}px,${y}px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});
const menu = document.querySelector('.menu');
const mobileMenu = document.querySelector('.mobile-menu');
menu?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

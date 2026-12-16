// Menu no celular
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
  }
});

// Abas de serviços (com setas do teclado)
const abas = [...document.querySelectorAll('[role="tab"]')];
function selecionar(aba) {
  abas.forEach(t => {
    const ativa = t === aba;
    t.setAttribute('aria-selected', ativa);
    t.tabIndex = ativa ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !ativa;
  });
  aba.focus();
}
abas.forEach((aba, i) => {
  aba.addEventListener('click', () => selecionar(aba));
  aba.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') selecionar(abas[(i + 1) % abas.length]);
    if (e.key === 'ArrowLeft') selecionar(abas[(i - 1 + abas.length) % abas.length]);
  });
});

document.documentElement.classList.add('js');
{
  const tlacitko = document.querySelector('.menu'), nav = document.querySelector('#nav');
  const nastav = o => { nav.classList.toggle('otevrene', o); tlacitko.setAttribute('aria-expanded', o); tlacitko.textContent = o ? 'Zavřít' : 'Menu'; };
  tlacitko.addEventListener('click', () => nastav(!nav.classList.contains('otevrene')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) nastav(false); });
}

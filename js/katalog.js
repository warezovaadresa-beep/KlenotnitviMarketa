{
  const $ = s => document.querySelector(s);
  const TYPY = { vse: 'Vše', prsten: 'Prsteny', nausnice: 'Náušnice', nahrdelnik: 'Náhrdelníky', privesek: 'Přívěsky', broz: 'Brože', snubni: 'Snubní prsteny' };
  const KOLEKCE = { hortenzie: 'Hortenzie', 'vlci-maky': 'Vlčí máky', magnolie: 'Magnólie', 'kapky-rosy': 'Kapky rosy', vltaviny: 'Vltavíny', lisejniky: 'Lišejníky', motyli: 'Motýlí kolekce', pasta: 'Collezione di Pasta', heptagons: 'Heptagons' };
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const kc = n => n.toLocaleString('cs-CZ') + '\u00a0Kč';
  const foto = (s, i, mala) => `img/${s.id}-${i}${mala ? '-s' : ''}.webp`;
  const stav = { typ: 'vse', kov: '', kolekce: '', razeni: 'vyber' };
  const dialog = $('#detail');

  $('#kolekce').insertAdjacentHTML('beforeend', Object.entries(KOLEKCE).map(([k, n]) => `<option value="${k}">${n}</option>`).join(''));
  $('#typy').innerHTML = Object.entries(TYPY).map(([k, n]) => `<button type="button" data-typ="${k}">${n}</button>`).join('');

  function vykresli() {
    const l = SPERKY.filter(s => (stav.typ === 'vse' || s.type === stav.typ) && (!stav.kov || s.metal.includes(stav.kov)) && (!stav.kolekce || s.col.includes(stav.kolekce)));
    if (stav.razeni === 'levne') l.sort((a, b) => a.price - b.price);
    if (stav.razeni === 'drahe') l.sort((a, b) => b.price - a.price);
    document.querySelectorAll('[data-typ]').forEach(b => b.setAttribute('aria-pressed', b.dataset.typ === stav.typ));
    for (const k of ['kov', 'kolekce', 'razeni']) $('#' + k).value = stav[k];
    $('#titul').textContent = KOLEKCE[stav.kolekce] || 'Šperky';
    $('#pocet').textContent = l.length === 1 ? '1 šperk' : l.length > 1 && l.length < 5 ? `${l.length} šperky` : `${l.length} šperků`;
    $('#prazdno').hidden = l.length > 0;
    $('#mrizka').innerHTML = l.map((s, i) => `<li><a class="karta" href="#${s.id}"><div class="ram"><img src="${foto(s, 1, 1)}" alt="${esc(s.name)}" width="640" height="640"${i > 7 ? ' loading="lazy"' : ''}>${s.photos > 1 ? `<img src="${foto(s, 2, 1)}" alt="" loading="lazy">` : ''}</div><h3>${esc(s.name)}</h3><p>${kc(s.price)}</p></a></li>`).join('');
  }

  function otevri(s) {
    const cisla = Array.from({ length: s.photos }, (_, i) => i + 1);
    $('#detail-obsah').innerHTML = `<div class="galerie" tabindex="0" aria-label="Fotografie šperku">${cisla.map(i => `<img src="${foto(s, i)}" alt="${esc(s.name)}, fotografie ${i}">`).join('')}</div>
      <div class="detail-text"><h2 id="detail-nazev">${esc(s.name)}</h2><p class="cena">${kc(s.price)}</p><p>${esc(s.text)}</p>
      ${s.photos > 1 ? `<div class="nahledy">${cisla.map(i => `<button type="button" data-foto="${i - 1}" aria-label="Zobrazit fotografii ${i}"><img src="${foto(s, i, 1)}" alt=""></button>`).join('')}</div>` : ''}
      <a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener">Koupit na Fleru</a>
      <p class="pozn">Objednávka i platba proběhnou bezpečně na Fler.cz. Rozhodující je cena a dostupnost uvedená tam.</p></div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  // adresa: #hortenzie = kolekce, #snubni = druh, #15813406 = detail šperku
  function zAdresy() {
    const h = location.hash.slice(1), s = SPERKY.find(x => x.id === h);
    if (s) return otevri(s);
    if (dialog.open) dialog.close();
    if (KOLEKCE[h]) Object.assign(stav, { typ: 'vse', kov: '', kolekce: h });
    else if (TYPY[h]) Object.assign(stav, { typ: h, kov: '', kolekce: '' });
    vykresli();
  }

  $('#typy').addEventListener('click', e => { const b = e.target.closest('[data-typ]'); if (b) { stav.typ = b.dataset.typ; vykresli(); } });
  for (const k of ['kov', 'kolekce', 'razeni']) $('#' + k).addEventListener('change', e => { stav[k] = e.target.value; vykresli(); });
  $('#zrusit').addEventListener('click', () => { Object.assign(stav, { typ: 'vse', kov: '', kolekce: '' }); vykresli(); });
  dialog.addEventListener('click', e => {
    const n = e.target.closest('[data-foto]'), g = $('.galerie');
    if (n) g.scrollTo({ left: g.clientWidth * n.dataset.foto, behavior: 'smooth' });
    else if (e.target === dialog || e.target.closest('.zavrit')) dialog.close();
  });
  dialog.addEventListener('close', () => { if (/^#\d+$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); });
  addEventListener('hashchange', zAdresy);
  vykresli(); zAdresy();
}

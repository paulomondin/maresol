/* Pousada Mar & Sol — interações e animações */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const WHATSAPP = '5513991964599';
  const CAPACIDADE = 4;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const track = (category, label) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'click', { event_category: category, event_label: label, value: 1 });
    }
  };

  /* ---------- Links de WhatsApp e rastreamento ---------- */
  $$('[data-wa]').forEach((a) => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el) {
      const [cat, label] = el.dataset.track.split('|');
      track(cat, label);
    }
  });

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Header: fundo ao rolar, esconde ao descer ---------- */
  const nav = $('#nav');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 60);
    const menuOpen = document.body.classList.contains('menu-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > 500 && y > lastY + 4);
    if (y < lastY - 4 || y < 500) nav.classList.remove('is-hidden');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Link ativo do menu conforme a seção visível */
  const navLinks = $$('.nav__links a');
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => sectionObs.observe(s));

  /* ---------- Menu mobile ---------- */
  const burger = $('#burger');
  const menu = $('#menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.setAttribute('aria-hidden', String(!open));
    if (open) nav.classList.add('is-scrolled');
    else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Revelação ao rolar (com escalonamento) ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-visible');
      revealObs.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  // atraso em cascata para elementos irmãos
  $$('.reveal').forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty('--d', `${Math.min(idx * 0.09, 0.6)}s`);
    revealObs.observe(el);
  });

  /* ---------- Parallax suave ---------- */
  const parallaxEls = $$('[data-parallax]');
  if (!reduceMotion && parallaxEls.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------- Slides do quarto ---------- */
  const slidesBox = $('#roomSlides');
  if (slidesBox) {
    const imgs = $$('img', slidesBox);
    const dots = $('.room__dots', slidesBox);
    let current = 0;
    let timer;
    imgs.forEach((img, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Foto ${i + 1} do quarto`);
      b.addEventListener('click', () => { go(i); restart(); });
      dots.appendChild(b);
    });
    const go = (i) => {
      imgs[current].classList.remove('is-active');
      dots.children[current].classList.remove('is-active');
      current = (i + imgs.length) % imgs.length;
      imgs[current].classList.add('is-active');
      dots.children[current].classList.add('is-active');
    };
    const restart = () => {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => go(current + 1), 4500);
    };
    go(0);
    // só roda quando visível
    new IntersectionObserver(([en]) => (en.isIntersecting ? restart() : clearInterval(timer))).observe(slidesBox);
  }

  /* ---------- Galeria ---------- */
  const photos = [
    ['quarto-casal-beliche', 'quartos', 'Quarto com cama de casal, beliche e painel do fundo do mar', 540, 720],
    ['cafe-anfitrioes', 'cafe', 'Ariana e Ricardo preparando o café da manhã', 720, 720],
    ['fachada-quartos', 'fachada', 'Pátio azul com as portas dos quartos', 640, 640],
    ['sala-estar', 'areas', 'Sala de estar com sofá de bambu e tapete de crochê', 540, 720],
    ['quarto-beliche', 'quartos', 'Quarto quádruplo com cama de casal e beliche', 720, 540],
    ['cesta-cafe', 'cafe', 'Cesta de café da manhã sobre mesa de madeira', 540, 720],
    ['terraco-mesa', 'areas', 'Terraço com mesa, cadeiras e guarda-sol', 540, 720],
    ['quarto-romantico', 'quartos', 'Quarto decorado com pétalas e balões de coração', 540, 720],
    ['portas-quartos', 'fachada', 'Portas dos quartos e mesinhas no pátio', 542, 720],
    ['anfitrioes-hospedes', 'cafe', 'Anfitriões recebendo hóspedes na pousada', 405, 720],
    ['quarto-porta-vista', 'quartos', 'Quarto com porta aberta para a área externa', 540, 720],
    ['sala-estar-2', 'areas', 'Espaço de convivência com decoração praiana', 540, 720],
    ['toalha-shell', 'quartos', 'Toalha bordada com conchas e estrelas-do-mar', 540, 720],
    ['area-externa', 'areas', 'Área externa coberta com mesa de pebolim e estacionamento', 540, 720],
    ['banheiro', 'quartos', 'Banheiro privativo com decoração marinha', 540, 720],
    ['porta-quarto-2', 'fachada', 'Porta do quarto 2', 542, 720],
    ['terraco', 'areas', 'Terraço ensolarado no andar de cima', 540, 720],
    ['cozinha', 'areas', 'Cozinha compartilhada com geladeira e micro-ondas', 540, 720],
    ['lavanderia', 'fachada', 'Corredor com pia e detalhes de golfinho', 540, 720],
    ['portao', 'fachada', 'Portão de entrada da pousada', 540, 720],
  ].map(([slug, cat, alt, w, h]) => ({
    src: `assets/img/galeria/${slug}.webp`,
    thumb: `assets/img/galeria/${slug}-sm.webp`,
    cat, alt, w, h,
  }));

  const masonry = $('#masonry');
  const tileObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      tileObs.unobserve(en.target);
    });
  }, { threshold: 0.1 });

  photos.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.dataset.cat = p.cat;
    b.dataset.index = i;
    b.dataset.alt = p.alt;
    b.setAttribute('aria-label', `Ampliar foto: ${p.alt}`);
    b.style.transitionDelay = `${(i % 4) * 0.08}s`;
    b.innerHTML = `<img src="${p.thumb}" alt="${p.alt}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">`;
    b.addEventListener('click', () => openLightbox(i));
    masonry.appendChild(b);
    tileObs.observe(b);
  });

  let activeFilter = 'todas';
  const visiblePhotos = () => photos.map((p, i) => i).filter((i) => activeFilter === 'todas' || photos[i].cat === activeFilter);

  $$('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      $$('.chip').forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
      });
      const tiles = $$('.tile', masonry);
      tiles.forEach((t) => t.classList.remove('is-in'));
      setTimeout(() => {
        tiles.forEach((t, k) => {
          const show = activeFilter === 'todas' || t.dataset.cat === activeFilter;
          t.classList.toggle('is-out', !show);
          if (show) {
            t.style.transitionDelay = `${(k % 6) * 0.05}s`;
            requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-in')));
          }
        });
      }, reduceMotion ? 0 : 280);
    });
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  const lbImg = $('img', lb);
  const lbCap = $('.lightbox__cap', lb);
  const lbCount = $('.lightbox__count', lb);
  let lbList = [];
  let lbPos = 0;
  let lastFocus = null;

  const showLb = () => {
    const p = photos[lbList[lbPos]];
    lbImg.style.animation = 'none';
    void lbImg.offsetWidth; // reinicia a animação
    lbImg.style.animation = '';
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCap.textContent = p.alt;
    lbCount.textContent = `${lbPos + 1} / ${lbList.length}`;
    // pré-carrega a próxima
    const next = photos[lbList[(lbPos + 1) % lbList.length]];
    if (next) { const pre = new Image(); pre.src = next.src; }
  };
  const openLightbox = (index) => {
    lbList = visiblePhotos();
    lbPos = Math.max(0, lbList.indexOf(index));
    lastFocus = document.activeElement;
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    showLb();
    $('.lightbox__close', lb).focus();
    track('Galeria', 'Abrir foto');
  };
  const closeLightbox = () => {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  };
  const step = (d) => { lbPos = (lbPos + d + lbList.length) % lbList.length; showLb(); };

  $('.lightbox__close', lb).addEventListener('click', closeLightbox);
  $('.lightbox__prev', lb).addEventListener('click', () => step(-1));
  $('.lightbox__next', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Tab') { // mantém o foco dentro do lightbox
      const f = $$('button', lb);
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- Contador da nota ---------- */
  const num = $('.reviews__num');
  if (num) {
    const target = parseFloat(num.dataset.count);
    const fmt = (v) => v.toFixed(1).replace('.', ',');
    const box = num.closest('.reveal') || num;
    new IntersectionObserver(([en], obs) => {
      if (!en.isIntersecting) return;
      obs.disconnect();
      if (reduceMotion) { num.textContent = fmt(target); return; }
      const t0 = performance.now();
      const dur = 1600;
      const tick = (t) => {
        const k = Math.min((t - t0) / dur, 1);
        num.textContent = fmt(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 }).observe(box);
  }

  /* ---------- Formulário de pré-reserva ---------- */
  const form = $('#bookingForm');
  const checkIn = $('#checkIn');
  const checkOut = $('#checkOut');
  const nightsEl = $('#nights');
  const adultsEl = $('#adults');
  const kidsEl = $('#kids');
  const kidsAges = $('#kidsAges');
  const capBar = $('#capBar');
  const capText = $('#capText');
  const capBox = $('.capacity');
  const errorEl = $('#formError');

  const isoLocal = (d) => {
    const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  };
  const parseISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmtBR = (s) => parseISO(s).toLocaleDateString('pt-BR');
  const today = isoLocal(new Date());
  checkIn.min = today;
  checkOut.min = today;

  const nights = () => {
    if (!checkIn.value || !checkOut.value) return 0;
    return Math.round((parseISO(checkOut.value) - parseISO(checkIn.value)) / 86400000);
  };

  const updateDates = () => {
    if (checkIn.value) {
      const minOut = isoLocal(new Date(parseISO(checkIn.value).getTime() + 86400000));
      checkOut.min = minOut;
      if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = '';
    }
    const n = nights();
    nightsEl.textContent = n > 0 ? `${n} ${n === 1 ? 'diária' : 'diárias'} · ${fmtBR(checkIn.value)} a ${fmtBR(checkOut.value)}` : '';
    if (n > 0) { nightsEl.classList.remove('is-pop'); void nightsEl.offsetWidth; nightsEl.classList.add('is-pop'); }
    [checkIn, checkOut].forEach((i) => { if (i.value) i.classList.remove('is-invalid'); });
  };
  checkIn.addEventListener('change', () => {
    updateDates();
    if (checkIn.value && !checkOut.value && typeof checkOut.showPicker === 'function') {
      try { checkOut.showPicker(); } catch (_) { /* alguns navegadores bloqueiam */ }
    }
  });
  checkOut.addEventListener('change', updateDates);

  const kidsAgesValues = () => $$('select', kidsAges).map((s) => s.value);

  const renderKids = () => {
    const n = Number(kidsEl.value);
    const prev = kidsAgesValues();
    kidsAges.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const label = document.createElement('label');
      label.innerHTML = `Idade da criança ${i + 1}
        <select>
          <option value="menor">Menos de 5 anos</option>
          <option value="maior">5 anos ou mais</option>
        </select>`;
      const sel = $('select', label);
      sel.value = prev[i] || 'menor';
      sel.addEventListener('change', updateCapacity);
      kidsAges.appendChild(label);
    }
  };

  const counted = () => Number(adultsEl.value) + kidsAgesValues().filter((v) => v === 'maior').length;

  function updateCapacity() {
    const c = counted();
    capBar.style.width = `${Math.min(c / CAPACIDADE, 1) * 100}%`;
    capBox.classList.toggle('is-full', c === CAPACIDADE);
    capBox.classList.toggle('is-over', c > CAPACIDADE);
    const menores = kidsAgesValues().filter((v) => v === 'menor').length;
    let txt = `${c} de ${CAPACIDADE} lugares ocupados`;
    if (menores) txt += ` · ${menores} ${menores === 1 ? 'criança menor' : 'crianças menores'} de 5 anos não ${menores === 1 ? 'conta' : 'contam'}`;
    if (c > CAPACIDADE) txt = `Passou da capacidade: ${c} pessoas para ${CAPACIDADE} lugares. Fale com a gente para ver outra opção.`;
    capText.textContent = txt;
  }

  $$('.stepper').forEach((st) => {
    const out = $('output', st);
    const min = Number(st.dataset.min);
    const max = Number(st.dataset.max);
    const [minus, plus] = $$('button', st);
    const sync = () => {
      minus.disabled = Number(out.value) <= min;
      plus.disabled = Number(out.value) >= max;
    };
    st.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const v = Math.min(max, Math.max(min, Number(out.value) + Number(b.dataset.step)));
      out.value = v;
      out.textContent = v;
      out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
      sync();
      if (out === kidsEl) renderKids();
      updateCapacity();
    });
    out.value = out.textContent;
    sync();
  });
  updateCapacity();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    if (!checkIn.value || !checkOut.value) {
      [checkIn, checkOut].forEach((i) => i.classList.toggle('is-invalid', !i.value));
      errorEl.textContent = 'Selecione as datas de check-in e check-out.';
      return;
    }
    if (checkIn.value < today) {
      checkIn.classList.add('is-invalid');
      errorEl.textContent = 'A data de check-in não pode estar no passado.';
      return;
    }
    if (nights() < 1) {
      checkOut.classList.add('is-invalid');
      errorEl.textContent = 'O check-out precisa ser depois do check-in.';
      return;
    }
    if (counted() > CAPACIDADE) {
      errorEl.textContent = `A capacidade do quarto é de ${CAPACIDADE} pessoas (crianças abaixo de 5 anos não contam).`;
      return;
    }

    const kids = kidsAgesValues();
    const n = nights();
    const pet = $('input[name="pet"]:checked', form).value;
    const obs = $('#obs').value.trim();
    let kidsTxt = 'nenhuma';
    if (kids.length) {
      const menores = kids.filter((v) => v === 'menor').length;
      const maiores = kids.length - menores;
      const parts = [];
      if (menores) parts.push(`${menores} com menos de 5 anos`);
      if (maiores) parts.push(`${maiores} com 5 anos ou mais`);
      kidsTxt = `${kids.length} (${parts.join(', ')})`;
    }
    const lines = [
      'Olá! Gostaria de fazer uma pré-reserva na Pousada Mar & Sol:',
      '',
      `Check-in: ${fmtBR(checkIn.value)}`,
      `Check-out: ${fmtBR(checkOut.value)} (${n} ${n === 1 ? 'diária' : 'diárias'})`,
      `Adultos: ${adultsEl.value}`,
      `Crianças: ${kidsTxt}`,
      `Pet: ${pet}`,
    ];
    if (obs) lines.push(`Observações: ${obs}`);
    lines.push('', 'Aguardo retorno!');

    track('WhatsApp', 'Botão Enviar Pré-Reserva');
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  });
})();

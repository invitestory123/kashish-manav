'use strict';

(() => {
  const config = window.INVITATION_CONFIG;
  if (!config) {
    console.warn('INVITATION_CONFIG missing');
    return;
  }

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

  const EVENT_ICONS = {
    mehndi:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 7c5 6 7 11 7 16a7 7 0 0 1-14 0c0-5 2-10 7-16z"/><path d="M24 23v14"/><path d="M16 30c-4-2-7-6-7-11 4 1 8 4 9 8"/><path d="M32 30c4-2 7-6 7-11-4 1-8 4-9 8"/><circle cx="24" cy="41.5" r="1.5" fill="currentColor"/></svg>',
    rings:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="19" cy="29" r="10"/><circle cx="29" cy="29" r="10"/><path d="M29 15.5l-3-3.5 3-3 3 3z"/></svg>',
    barat:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 36V23c0-7 5-12 13-15 8 3 13 8 13 15v13"/><path d="M7 36h34"/><path d="M17 36v-8a7 7 0 0 1 14 0v8"/><circle cx="24" cy="30" r="2"/></svg>',
    valima:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 36h24"/><path d="M15 36v-3a9 9 0 0 1 18 0v3"/><path d="M24 11v6"/><path d="M17 14l3 4"/><path d="M31 14l-3 4"/><circle cx="24" cy="23" r="6"/><circle cx="24" cy="23" r="2"/></svg>'
  };

  const WARDROBE_ICONS = {
    cocktail:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13h24L24 27z"/><path d="M24 27v11"/><path d="M17 38h14"/><path d="M33 9l2-3M37 13l3-1"/></svg>',
    afterparty:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12l7 3 7-3 7 6-4 6-3-2v15H17V22l-3 2-4-6z"/><path d="M21 13a3 3 0 0 0 6 0"/></svg>',
    pastel:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="3.5"/><path d="M24 11c3 4 3 7 0 9.5-3-2.5-3-5.5 0-9.5z"/><path d="M24 37c3-4 3-7 0-9.5-3 2.5-3 5.5 0 9.5z"/><path d="M11 24c4-3 7-3 9.5 0-2.5 3-5.5 3-9.5 0z"/><path d="M37 24c-4-3-7-3-9.5 0 2.5 3 5.5 3 9.5 0z"/><path d="M15 15c4 1 6 3 6.5 6.5C18 21 16 19 15 15z"/><path d="M33 33c-4-1-6-3-6.5-6.5 3.5.5 5.5 2.5 6.5 6.5z"/><path d="M33 15c-1 4-3 6-6.5 6.5.5-3.5 2.5-5.5 6.5-6.5z"/><path d="M15 33c1-4 3-6 6.5-6.5-.5 3.5-2.5 5.5-6.5 6.5z"/></svg>',
    ethnic:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M26 11a11 11 0 1 0 11 15 8.5 8.5 0 0 1-11-15z"/><path d="M32 13v4M30 15h4"/><path d="M14 36h20"/></svg>'
  };

  const CAL_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="1.5"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>';

  function bindDataObject(obj, prefix = '') {
    if (!obj) return;
    Object.entries(obj).forEach(([key, val]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        bindDataObject(val, path);
      } else if (typeof val === 'string') {
        qsa(`[data-bind="${path}"]`).forEach((el) => {
          el.textContent = val;
        });
      }
    });
  }

  function applyTheme() {
    if (!config.theme) return;
    const rootStyle = document.documentElement.style;
    Object.entries(config.theme).forEach(([key, value]) => {
      rootStyle.setProperty(`--${key}`, value);
    });
  }

  function formatNameParts(fullName) {
    const parts = String(fullName || '').trim().split(/\s+/);
    if (!parts[0]) return '';
    return parts.length > 1 ? `${parts[0]}<span>${parts.slice(1).join(' ')}</span>` : parts[0];
  }

  function hydrateContent() {
    applyTheme();
    bindDataObject(config.copy, 'copy');
    bindDataObject(config.couple, 'couple');
    bindDataObject(config.wedding, 'wedding');
    bindDataObject(config.dressCode, 'dressCode');

    const groomEl = qs('#groomName');
    const brideEl = qs('#brideName');
    if (groomEl) groomEl.innerHTML = formatNameParts(config.couple?.groom?.name);
    if (brideEl) brideEl.innerHTML = formatNameParts(config.couple?.bride?.name);

    const firstGroom = String(config.couple?.groom?.name || '').split(' ')[0];
    const firstBride = String(config.couple?.bride?.name || '').split(' ')[0];
    const sigHtml = `${firstBride}<span>&amp;</span>${firstGroom}`;

    const welcomeSig = qs('#welcomeSignature');
    if (welcomeSig) welcomeSig.innerHTML = sigHtml;

    const closingNames = qs('#closingNames');
    if (closingNames) closingNames.innerHTML = sigHtml;

    const closingDetails = qs('#closingDetails');
    if (closingDetails) {
      closingDetails.textContent = '28th February – 2nd March, 2027';
    }

    const introVideo = qs('#introVideo');
    const introSource = qs('#introVideoSource');
    if (introSource && config.media?.introVideo) {
      introSource.src = config.media.introVideo;
      if (introVideo) introVideo.load();
    }
    if (introVideo && config.media?.introPoster) {
      introVideo.poster = config.media.introPoster;
    }

    const audio = qs('#backgroundMusic');
    if (audio && config.media?.music) {
      audio.src = config.media.music;
    }

    if (config.site?.title) {
      document.title = config.site.title;
    }
  }

  function setupHero() {
    const hero = qs('#hero');
    const video = qs('#introVideo');
    const audio = qs('#backgroundMusic');
    const body = document.body;
    if (!hero) return;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const lockTop = () => {
      if (body.classList.contains('intro-locked')) {
        window.scrollTo(0, 0);
      }
    };
    lockTop();
    window.addEventListener('load', lockTop);
    window.addEventListener('pageshow', lockTop);

    const openingLabel = qs('.opening-label', hero);
    if (openingLabel) openingLabel.textContent = 'Tap to open';

    function openInvitation() {
      if (hero.classList.contains('is-open')) return;
      hero.classList.remove('is-closed');
      hero.classList.add('is-open');
      body.classList.remove('intro-locked');
      hero.removeAttribute('role');
      hero.removeAttribute('tabindex');
      hero.removeAttribute('aria-label');

      if (video) {
        video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }

      if (audio && audio.src) {
        audio.volume = 0.45;
        const ap = audio.play();
        if (ap && typeof ap.catch === 'function') ap.catch(() => {});
      }
    }

    hero.addEventListener('click', openInvitation);
    hero.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openInvitation();
      }
    });
  }

  function setupScratchCard() {
    const canvas = qs('#scratchCanvas');
    const wrap = qs('#scratchCard');
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    let drawing = false;
    let revealed = false;
    let maskAlpha = null;
    let lastPoint = null;

    function loadMask() {
      maskAlpha = null;
      const w = canvas.width;
      const h = canvas.height;
      const img = new Image();
      img.onload = () => {
        if (!w || !h || canvas.width !== w || canvas.height !== h) return;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0, w, h);
        maskAlpha = octx.getImageData(0, 0, w, h).data;
      };
      img.src = './assets/images/scratch-window.png';
    }

    function paintSurface(width, height) {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#c7a468');
      grad.addColorStop(0.3, '#e5cf9f');
      grad.addColorStop(0.5, '#f4e4bd');
      grad.addColorStop(0.7, '#e5cf9f');
      grad.addColorStop(1, '#ba9153');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < 160; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random() * 2 + 0.3;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 238, ${Math.random() * 0.5 + 0.12})`;
        ctx.fill();
      }

      ctx.save();
      ctx.font = `600 ${Math.max(9, Math.min(width * 0.024, 15))}px "DM Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(96, 63, 35, 0.85)';
      ctx.letterSpacing = '3px';
      ctx.fillText('SCRATCH HERE ✦', width / 2, height / 2);
      ctx.restore();
    }

    function resize() {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintSurface(rect.width, rect.height);
      loadMask();
    }

    function getPoint(event) {
      const rect = canvas.getBoundingClientRect();
      const touch = event.touches ? event.touches[0] : event;
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    }

    function scratchAt(pt) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 52;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (lastPoint) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      lastPoint = pt;
    }

    function launchPetals() {
      const container = document.createElement('div');
      container.className = 'petal-shower';
      document.body.appendChild(container);

      const colors = [
        'radial-gradient(circle at 30% 30%, #f8e5cf, #dfc098)',
        'radial-gradient(circle at 30% 30%, #f6dfd4, #d99f8d)',
        'radial-gradient(circle at 30% 30%, #f2d9b8, #c4975a)',
        'radial-gradient(circle at 30% 30%, #fbf0e3, #e6cab0)',
        'radial-gradient(circle at 30% 30%, #ead6c3, #b97d6d)'
      ];

      const petals = [];
      const w = window.innerWidth;
      const h = window.innerHeight;

      for (let i = 0; i < 50; i++) {
        const el = document.createElement('i');
        const size = 8 + Math.random() * 14;
        el.style.width = `${size}px`;
        el.style.height = `${size * 0.6}px`;
        el.style.borderRadius = '50% 0 50% 0';
        el.style.background = colors[Math.floor(Math.random() * colors.length)];
        el.style.opacity = '0';
        container.appendChild(el);
        petals.push({
          el,
          x: Math.random() * w,
          y: -(Math.random() * h * 0.3 + 30),
          vx: (Math.random() - 0.5) * 1.6,
          vy: 1.2 + Math.random() * 2.5,
          rot: Math.random() * 360,
          rotV: (Math.random() - 0.5) * 4,
          sway: Math.random() * Math.PI * 2,
          swayAmp: 0.4 + Math.random() * 0.8,
          opacity: 0,
          fadeIn: true
        });
      }

      let elapsed = 0;
      const total = 4800;

      function tick() {
        elapsed += 16;
        const progress = elapsed / total;
        petals.forEach((p) => {
          if (p.fadeIn) {
            p.opacity = Math.min(p.opacity + 0.06, 0.9);
            if (p.opacity >= 0.9) p.fadeIn = false;
          }
          if (progress > 0.7) p.opacity -= 0.015;
          p.sway += 0.03;
          p.x += p.vx + Math.sin(p.sway) * p.swayAmp + Math.sin(elapsed * 0.001 + p.sway) * 0.3;
          p.y += p.vy;
          p.rot += p.rotV;
          p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
          p.el.style.opacity = String(Math.max(0, p.opacity));
        });
        if (progress < 1) requestAnimationFrame(tick);
        else container.remove();
      }

      requestAnimationFrame(tick);
    }

    function revealDate() {
      if (revealed) return;
      revealed = true;
      canvas.style.opacity = '0';
      canvas.style.transform = 'scale(1.04)';
      canvas.style.pointerEvents = 'none';
      wrap.classList.add('is-revealed');

      const note = qs('#scratchNote');
      if (note) note.style.pointerEvents = 'none';

      const heading = qs('#scratchHeading');
      if (heading) heading.textContent = 'Save the Date';

      canvas.setAttribute('aria-hidden', 'true');
      document.dispatchEvent(new CustomEvent('invitation:date-revealed'));
      setTimeout(launchPetals, 300);
    }

    function checkProgress() {
      if (revealed) return;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const mask = maskAlpha && maskAlpha.length === data.length ? maskAlpha : null;
      let cleared = 0;
      let sampled = 0;
      for (let i = 3; i < data.length; i += 16) {
        if (mask && mask[i] < 128) continue;
        sampled++;
        if (data[i] === 0) cleared++;
      }
      const ratio = sampled ? cleared / sampled : 0;
      if (ratio > 0.42) revealDate();
    }

    canvas.addEventListener('mousedown', (e) => {
      drawing = true;
      scratchAt(getPoint(e));
    });
    canvas.addEventListener('mousemove', (e) => {
      if (drawing) scratchAt(getPoint(e));
    });
    canvas.addEventListener('mouseup', () => {
      drawing = false;
      lastPoint = null;
      checkProgress();
    });
    canvas.addEventListener('mouseleave', () => {
      lastPoint = null;
      if (drawing) {
        drawing = false;
        checkProgress();
      }
    });
    canvas.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        drawing = true;
        scratchAt(getPoint(e));
      },
      { passive: false }
    );
    canvas.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        if (drawing) scratchAt(getPoint(e));
      },
      { passive: false }
    );
    canvas.addEventListener('touchend', () => {
      drawing = false;
      lastPoint = null;
      checkProgress();
    });
    canvas.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !revealed) {
        e.preventDefault();
        revealDate();
      }
    });

    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        if (!revealed) resize();
      }).observe(wrap);
    }
  }

  function setupCountdown() {
    const daysEl = qs('#countdownDays');
    const hoursEl = qs('#countdownHours');
    const minsEl = qs('#countdownMinutes');
    const secsEl = qs('#countdownSeconds');
    if (!daysEl || !config.wedding?.isoDate) return;

    const target = new Date(config.wedding.isoDate).getTime();

    function update() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  function renderProgramTimeline() {
    const container = qs('#programTimeline');
    if (!container || !Array.isArray(config.program)) return;

    let lastDay = '';
    config.program.forEach((item) => {
      const article = document.createElement('article');

      const timeEl = document.createElement('time');
      timeEl.textContent = item.time;

      const body = document.createElement('div');
      if (item.day && item.day !== lastDay) {
        lastDay = item.day;
        const dayTag = document.createElement('span');
        dayTag.className = 'timeline-day';
        dayTag.textContent = item.day;
        body.appendChild(dayTag);
      }

      const h3 = document.createElement('h3');
      h3.textContent = item.title;
      body.appendChild(h3);

      if (item.note) {
        const p = document.createElement('p');
        p.textContent = item.note;
        body.appendChild(p);
      }

      article.appendChild(timeEl);
      article.appendChild(body);
      container.appendChild(article);
    });
  }

  function renderDressCode() {
    const paletteEl = qs('#dressPalette');
    if (paletteEl && Array.isArray(config.dressCode?.swatches)) {
      config.dressCode.swatches.forEach((color) => {
        const swatch = document.createElement('i');
        swatch.style.background = color;
        swatch.setAttribute('aria-label', color);
        paletteEl.appendChild(swatch);
      });
    }

    const wardrobeRoot = qs('#wardrobeGrid');
    if (wardrobeRoot && Array.isArray(config.dressCode?.days)) {
      config.dressCode.days.forEach((dayGroup) => {
        const group = document.createElement('div');
        group.className = 'wardrobe-day-group';

        const heading = document.createElement('h3');
        heading.className = 'wardrobe-date-heading';
        heading.textContent = dayGroup.dateLabel;
        group.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'wardrobe-cards';

        dayGroup.events.forEach((ev) => {
          const card = document.createElement('article');
          card.className = 'wardrobe-card reveal';

          if (ev.icon && WARDROBE_ICONS[ev.icon]) {
            const iconWrap = document.createElement('span');
            iconWrap.className = 'wardrobe-icon';
            iconWrap.setAttribute('aria-hidden', 'true');
            iconWrap.innerHTML = WARDROBE_ICONS[ev.icon];
            card.appendChild(iconWrap);
          }

          const title = document.createElement('h4');
          title.className = 'wardrobe-event-title';
          title.textContent = ev.title;

          const subtitle = document.createElement('p');
          subtitle.className = 'wardrobe-event-subtitle';
          subtitle.textContent = ev.subtitle;

          const rule = document.createElement('span');
          rule.className = 'wardrobe-rule';
          rule.setAttribute('aria-hidden', 'true');

          const codeLabel = document.createElement('span');
          codeLabel.className = 'wardrobe-code-label';
          codeLabel.textContent = 'Dress Code';

          const codeTheme = document.createElement('strong');
          codeTheme.className = 'wardrobe-code-theme';
          codeTheme.textContent = ev.code;

          const attire = document.createElement('p');
          attire.className = 'wardrobe-attire';
          attire.textContent = ev.attire;

          card.append(title, subtitle, rule, codeLabel, codeTheme, attire);

          if (Array.isArray(ev.colors) && ev.colors.length) {
            const dots = document.createElement('div');
            dots.className = 'wardrobe-mini-palette';
            dots.setAttribute('aria-label', `${ev.title} palette`);
            ev.colors.forEach((hex) => {
              const dot = document.createElement('span');
              dot.style.background = hex;
              dots.appendChild(dot);
            });
            card.appendChild(dots);
          }

          grid.appendChild(card);
        });

        group.appendChild(grid);
        wardrobeRoot.appendChild(group);
      });
    }
  }

  function coupleShortTitle() {
    const g = String(config.couple?.groom?.name || '').split(' ')[0];
    const b = String(config.couple?.bride?.name || '').split(' ')[0];
    return `${b} & ${g}`;
  }

  function toCalEvent(ev) {
    const start = new Date(ev.start);
    const end = new Date(ev.end);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
    const descParts = [`${ev.name} — ${coupleShortTitle()}'s wedding`];
    if (ev.location) descParts.push(ev.location);
    if (ev.mapLink) descParts.push(`Directions: ${ev.mapLink}`);
    return {
      uid: `${ev.name.toLowerCase().replace(/\W+/g, '-')}-${start.getTime()}@wedding-invitation`,
      title: `${ev.name} · ${coupleShortTitle()}`,
      start,
      end,
      location: ev.location || 'Wedding Venue',
      description: descParts.join('\n')
    };
  }

  const pad2 = (n) => String(n).padStart(2, '0');

  function formatUtc(date) {
    return (
      date.getUTCFullYear() +
      pad2(date.getUTCMonth() + 1) +
      pad2(date.getUTCDate()) +
      'T' +
      pad2(date.getUTCHours()) +
      pad2(date.getUTCMinutes()) +
      pad2(date.getUTCSeconds()) +
      'Z'
    );
  }

  function googleCalUrl(ev) {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.title,
      dates: `${formatUtc(ev.start)}/${formatUtc(ev.end)}`,
      details: ev.description,
      location: ev.location
    });
    return `https://calendar.google.com/calendar/render?${params.toString().replace(/\+/g, '%20')}`;
  }

  function outlookCalUrl(ev) {
    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      subject: ev.title,
      startdt: ev.start.toISOString(),
      enddt: ev.end.toISOString(),
      body: ev.description,
      location: ev.location
    });
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString().replace(/\+/g, '%20')}`;
  }

  function escapeIcs(str) {
    return String(str).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,');
  }

  function foldIcsLine(line) {
    const out = [];
    while (line.length > 73) {
      out.push(line.slice(0, 73));
      line = ' ' + line.slice(73);
    }
    out.push(line);
    return out.join('\r\n');
  }

  function downloadIcs(events, filename) {
    const stamp = formatUtc(new Date());
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kashish & Manav//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];
    events.forEach((ev) => {
      lines.push(
        'BEGIN:VEVENT',
        `UID:${ev.uid}`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${formatUtc(ev.start)}`,
        `DTEND:${formatUtc(ev.end)}`,
        `SUMMARY:${escapeIcs(ev.title)}`,
        `LOCATION:${escapeIcs(ev.location)}`,
        `DESCRIPTION:${escapeIcs(ev.description)}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'TRIGGER:-PT1H',
        'DESCRIPTION:Reminder',
        'END:VALARM',
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');

    const ics = lines.map(foldIcsLine).join('\r\n') + '\r\n';
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  let activeMenu = null;
  let cleanupMenu = null;

  function closeCalMenu() {
    if (cleanupMenu) cleanupMenu();
    if (activeMenu) activeMenu.remove();
    activeMenu = null;
    cleanupMenu = null;
  }

  function openCalMenu(anchor, rawEvent) {
    closeCalMenu();
    const calEv = toCalEvent(rawEvent);
    if (!calEv) return;

    const menu = document.createElement('div');
    menu.className = 'cal-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', `Add ${rawEvent.name} to calendar`);

    const heading = document.createElement('span');
    heading.className = 'cal-menu-title';
    heading.textContent = `Add ${rawEvent.name} to calendar`;
    menu.appendChild(heading);

    const makeLink = (label, href) => {
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('role', 'menuitem');
      a.textContent = label;
      a.addEventListener('click', closeCalMenu);
      return a;
    };

    const icsBtn = document.createElement('button');
    icsBtn.type = 'button';
    icsBtn.setAttribute('role', 'menuitem');
    icsBtn.textContent = 'Apple / Outlook (.ics)';
    icsBtn.addEventListener('click', () => {
      downloadIcs([calEv], `${rawEvent.name.toLowerCase().replace(/\W+/g, '-')}.ics`);
      closeCalMenu();
    });

    menu.append(
      makeLink('Google Calendar', googleCalUrl(calEv)),
      icsBtn,
      makeLink('Outlook.com', outlookCalUrl(calEv))
    );
    document.body.appendChild(menu);

    const rect = anchor.getBoundingClientRect();
    const mw = menu.offsetWidth;
    const mh = menu.offsetHeight;
    let left = rect.left + rect.width / 2 - mw / 2;
    left = Math.max(8, Math.min(left, document.documentElement.clientWidth - mw - 8));
    let top = rect.bottom + 10;
    if (top + mh > window.innerHeight - 8 && rect.top - mh - 10 > 8) {
      top = rect.top - mh - 10;
    }

    menu.style.left = `${left + window.scrollX}px`;
    menu.style.top = `${top + window.scrollY}px`;

    const onOutside = (e) => {
      if (!menu.contains(e.target) && !anchor.contains(e.target)) closeCalMenu();
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        closeCalMenu();
        anchor.focus();
      }
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onEsc);
    activeMenu = menu;
    cleanupMenu = () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };

    const first = qs('[role="menuitem"]', menu);
    if (first) first.focus({ preventScroll: true });
  }

  function renderEventsAndCalendars() {
    const container = qs('#preWeddingEvents');
    const events = config.preWeddingEvents || [];

    if (container && events.length) {
      events.forEach((ev) => {
        const card = document.createElement('article');
        const t = ev.theme || {};
        if (t.bg) card.style.background = t.bg;
        if (t.text) card.style.color = t.text;
        card.style.setProperty('--event-border', t.border || '');
        card.style.setProperty('--event-meta', t.meta || t.border || '');
        card.style.setProperty('--event-accent', t.accent || t.text || '');
        card.style.setProperty('--event-icon', t.icon || t.border || '');
        card.style.setProperty('--event-btn', t.button || '');
        card.style.setProperty('--event-on-accent', t.onAccent || '');

        const iconMarkup = (ev.icon && EVENT_ICONS[ev.icon]) || EVENT_ICONS.rings;
        const iconSpan = document.createElement('span');
        iconSpan.className = 'event-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = iconMarkup;
        card.appendChild(iconSpan);

        const h3 = document.createElement('h3');
        h3.textContent = ev.name;
        card.appendChild(h3);

        const calObj = toCalEvent(ev);
        const dateTimeLabel = `${ev.date} · ${ev.time}`;
        if (calObj) {
          const dateBtn = document.createElement('button');
          dateBtn.type = 'button';
          dateBtn.className = 'event-date';
          dateBtn.setAttribute('aria-label', `${ev.name}, ${dateTimeLabel}. Add to calendar`);
          dateBtn.innerHTML = `<span class="cal-ico" aria-hidden="true">${CAL_ICON_SVG}</span><span></span>`;
          dateBtn.lastElementChild.textContent = dateTimeLabel;
          dateBtn.addEventListener('click', () => openCalMenu(dateBtn, ev));
          card.appendChild(dateBtn);
        } else {
          const p = document.createElement('p');
          p.textContent = dateTimeLabel;
          card.appendChild(p);
        }

        if (ev.location) {
          const small = document.createElement('small');
          small.textContent = ev.location;
          card.appendChild(small);
        }

        const actions = document.createElement('div');
        actions.className = 'event-actions';
        if (ev.mapLink) {
          const mapA = document.createElement('a');
          mapA.className = 'event-btn';
          mapA.href = ev.mapLink;
          mapA.target = '_blank';
          mapA.rel = 'noreferrer';
          mapA.textContent = 'View Map';
          actions.appendChild(mapA);
        }
        if (calObj) {
          const calBtn = document.createElement('button');
          calBtn.type = 'button';
          calBtn.className = 'event-btn';
          calBtn.textContent = 'Add to Calendar';
          calBtn.addEventListener('click', () => openCalMenu(calBtn, ev));
          actions.appendChild(calBtn);
        }
        card.appendChild(actions);
        container.appendChild(card);
      });
    }

    qsa('[data-cal-icon]').forEach((el) => {
      el.insertAdjacentHTML('afterbegin', `<span class="cal-ico" aria-hidden="true">${CAL_ICON_SVG}</span>`);
    });

    const mainWeddingEvent = {
      name: config.wedding?.calendarEvent || 'Kashish & Manav Wedding',
      start: config.wedding?.isoDate || '2027-02-28T12:00:00+05:30',
      end: '2027-03-02T11:00:00+05:30',
      location: 'Fairfield by Marriott Benaulim Goa'
    };

    const saveDateBtn = qs('#saveDateBtn');
    if (saveDateBtn) {
      saveDateBtn.addEventListener('click', () => openCalMenu(saveDateBtn, mainWeddingEvent));
    }

    document.addEventListener('invitation:date-revealed', () => {
      if (saveDateBtn) saveDateBtn.hidden = false;
      const dateReveal = qs('.date-reveal');
      if (dateReveal) {
        dateReveal.classList.add('is-actionable');
        dateReveal.setAttribute('role', 'button');
        dateReveal.setAttribute('tabindex', '0');
        dateReveal.setAttribute('aria-label', 'Add wedding date to calendar');
        dateReveal.addEventListener('click', () => openCalMenu(dateReveal, mainWeddingEvent));
        dateReveal.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openCalMenu(dateReveal, mainWeddingEvent);
          }
        });
      }
    });

    const addAllBtn = qs('#addAllCal');
    if (addAllBtn) {
      addAllBtn.addEventListener('click', () => {
        const list = events.map(toCalEvent).filter(Boolean);
        if (list.length) downloadIcs(list, 'kashish-manav-wedding-festivities.ics');
      });
    }
  }

  function renderEldersClosing() {
    const root = qs('#eldersClosing');
    const elders = config.elders;
    if (!root || !elders) return;

    const block = document.createElement('div');
    block.className = 'elders-block';

    if (elders.blessingHeading) {
      const p = document.createElement('p');
      p.className = 'elders-heading';
      p.textContent = elders.blessingHeading;
      block.appendChild(p);
    }

    if (Array.isArray(elders.eldersNames)) {
      const list = document.createElement('div');
      list.className = 'elders-names';
      elders.eldersNames.forEach((name) => {
        const span = document.createElement('span');
        span.textContent = name;
        list.appendChild(span);
      });
      block.appendChild(list);
    }

    if (elders.warmWishesHeading) {
      const p2 = document.createElement('p');
      p2.className = 'elders-sub-heading';
      p2.textContent = elders.warmWishesHeading;
      block.appendChild(p2);
    }

    if (Array.isArray(elders.warmWishesNames) && elders.warmWishesNames.length) {
      const list2 = document.createElement('div');
      list2.className = 'elders-names';
      elders.warmWishesNames.forEach((name) => {
        const span = document.createElement('span');
        span.textContent = name;
        list2.appendChild(span);
      });
      block.appendChild(list2);
    }

    root.appendChild(block);
  }

  function setupReveals() {
    const targets = qsa('.reveal');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function init() {
    hydrateContent();
    setupHero();
    setupScratchCard();
    setupCountdown();
    renderProgramTimeline();
    renderDressCode();
    renderEventsAndCalendars();
    renderEldersClosing();
    setupReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

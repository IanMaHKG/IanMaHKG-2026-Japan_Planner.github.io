/* ─── Day weather badge (also used by weather.js to refresh a card in place) ─── */
function weatherBadgeHtml(day) {
  return day.weather ? `
          <div class="day-weather" aria-label="Weather: ${day.weather.high} / ${day.weather.low}" title="${day.weather._live ? '🔴 Live Open-Meteo Forecast · Updated ' + day.weather._liveTimestamp + ' · ' : 'Curated Winter Forecast · '}${day.weather.high} / ${day.weather.low}">
            <span class="weather-day-icon">${day.weather.icon}</span>
            <div class="weather-meta">
              <div class="weather-temp-range">
                <span class="temp-high">${day.weather.high}</span>
                <span class="temp-divider">/</span>
                <span class="temp-low">${day.weather.low}</span>
                ${day.weather._live ? '<span class="weather-live-chip">🔴 LIVE</span>' : ''}
              </div>
              <div class="weather-condition">
                <span class="lang-en">${day.weather.condition.en}</span>
                <span class="lang-zh">${day.weather.condition.zh}</span>
              </div>
            </div>
          </div>` : '';
}

/* ─── Itinerary Timeline ─── */
function renderItinerary() {
  const container = document.getElementById('timeline');
  const itin = window.ITINERARY_DATA;
  if (!container || !itin) return;

  // Reset active filter button to "all" and ensure day cards are shown
  document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
  const allTab = document.querySelector('.day-tab[data-region="all"]');
  if (allTab) allTab.classList.add('active');

  const html = itin.map(day => {
    const tagsHtml = day.tags.map(tag => {
      if (tag.type === 'city') {
        return `<span class="tag tag-city">${tag.text}</span>`;
      } else if (tag.type === 'transport') {
        return `<span class="tag tag-transport">${tag.text}</span>`;
      } else if (tag.type === 'pace') {
        return `
          <span class="tag tag-pace">
            <span class="lang-en">${tag.en}</span>
            <span class="lang-zh">${tag.zh}</span>
          </span>`;
      } else if (tag.type === 'special') {
        if (tag.text) {
          return `<span class="tag tag-special">${tag.text}</span>`;
        } else {
          return `
            <span class="tag tag-special">
              <span class="lang-en">${tag.en}</span>
              <span class="lang-zh">${tag.zh}</span>
            </span>`;
        }
      }
      return '';
    }).join('');

    const blocksHtml = day.blocks.map(block => {
      const mealHtml = block.activity.meal ? `
        <div class="meal-rec">
          <span class="meal-icon">${block.activity.meal.icon}</span>
          <span class="lang-en">${block.activity.meal.en}</span>
          <span class="lang-zh">${block.activity.meal.zh}</span>
        </div>` : '';

      const optionsHtml = (block.activity.options && block.activity.options.length) ? `
        <div class="activity-options" data-active="0">
          <div class="activity-options-bar" role="tablist">
            ${block.activity.options.map((opt, oi) => `
            <button type="button" class="activity-option-btn${oi === 0 ? ' active' : ''}" role="tab" aria-selected="${oi === 0}" onclick="selectActivityOption(this, ${oi})">
              <span class="lang-en">${opt.label.en}</span>
              <span class="lang-zh">${opt.label.zh}</span>
            </button>`).join('')}
          </div>
          ${block.activity.options.map((opt, oi) => `
          <ul class="activity-option-panel${oi === 0 ? ' active' : ''}" role="tabpanel">
            ${opt.places.map(p => `
            <li>
              <strong class="lang-en">${p.name.en}</strong><strong class="lang-zh">${p.name.zh}</strong>
              <span class="lang-en">${p.desc.en}</span><span class="lang-zh">${p.desc.zh}</span>
            </li>`).join('')}
          </ul>`).join('')}
        </div>` : '';

      return `
        <div class="timeline-block">
          <div class="time-badge">
            <span class="lang-en">${block.time.en}</span>
            <span class="lang-zh">${block.time.zh}</span>
          </div>
          <div class="activity">
            <h4>
              <span class="lang-en">${block.activity.title.en}</span>
              <span class="lang-zh">${block.activity.title.zh}</span>
            </h4>
            <p class="lang-en">${block.activity.desc.en}</p>
            <p class="lang-zh">${block.activity.desc.zh}</p>
            ${mealHtml}
            ${optionsHtml}
          </div>
        </div>`;
    }).join('');

    const tipHtml = day.tip ? `
      <div class="day-tip">
        <span class="lang-en">${day.tip.en}</span>
        <span class="lang-zh">${day.tip.zh}</span>
      </div>` : '';

    return `
      <!-- ════ DAY ${day.dayNum} ════ -->
      <div class="day-card" data-region="${day.region}" id="${day.id}">
        <div class="day-header" onclick="toggleDay(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleDay(this);}" role="button" tabindex="0" aria-expanded="false">
          <div class="day-badge">
            <span class="day-num">${day.dayNum}</span>
            <span class="day-date">${day.date}</span>
          </div>
          <div class="day-info">
            <h3>
              <span class="lang-en">${day.title.en}</span>
              <span class="lang-zh">${day.title.zh}</span>
            </h3>
            <div class="day-tags">
              ${tagsHtml}
            </div>
          </div>
          ${weatherBadgeHtml(day)}
          <div class="day-chevron">▼</div>
        </div>
        <div class="day-body">
          <div class="day-body-content">
            ${blocksHtml}
            ${tipHtml}
          </div>
          <div class="day-map" id="day-map-${day.id}"></div>
        </div>
      </div>`;
  }).join('\n');

  // Tear down open day maps first: day ids are reused on every render, so
  // replacing the HTML would otherwise orphan live MapLibre instances (WebGL contexts).
  document.querySelectorAll('.day-card.open').forEach(c => {
    if (typeof window.destroyDayMap === 'function') window.destroyDayMap(c.id);
  });

  container.innerHTML = html;
}

/* ─── Activity option toggle (pick one of several choices inside a block) ─── */
function selectActivityOption(btn, index) {
  const wrap = btn.closest('.activity-options');
  if (!wrap) return;
  wrap.querySelectorAll('.activity-option-btn').forEach((b, i) => {
    b.classList.toggle('active', i === index);
    b.setAttribute('aria-selected', String(i === index));
  });
  wrap.querySelectorAll('.activity-option-panel').forEach((p, i) => p.classList.toggle('active', i === index));
}

/* ─── Day Card Accordion ─── */
function toggleDay(header) {
  const card = header.closest('.day-card');
  const wasOpen = card.classList.contains('open');

  // Close all other open cards and destroy their map contexts
  document.querySelectorAll('.day-card.open').forEach(c => {
    if (c !== card) {
      // Collapse cards above `card` without transition so layout settles before scrolling
      const precedes = Boolean(c.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING);
      const otherBody = precedes ? c.querySelector('.day-body') : null;
      if (otherBody) otherBody.style.transition = 'none';
      c.classList.remove('open');
      if (otherBody) {
        void otherBody.offsetHeight;
        otherBody.style.transition = '';
      }
      const hdr = c.querySelector('.day-header');
      if (hdr) hdr.setAttribute('aria-expanded', 'false');
      if (typeof window.destroyDayMap === 'function') window.destroyDayMap(c.id);
    }
  });

  // Toggle current card
  card.classList.toggle('open', !wasOpen);
  header.setAttribute('aria-expanded', !wasOpen ? 'true' : 'false');

  if (!wasOpen) {
    const dayId = card.id;
    const mapEl = document.getElementById('day-map-' + dayId);

    if (mapEl && typeof window.initDayMap === 'function') {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const triggerMapInit = () => {
        if (!card.classList.contains('open')) return;
        if (mapEl.dataset.mapInited) {
          if (mapEl._dayMap) mapEl._dayMap.invalidateSize();
          if (mapEl._dayFitAll) mapEl._dayFitAll();
        } else {
          window.initDayMap(dayId);
        }
      };

      if (prefersReducedMotion) {
        triggerMapInit();
      } else {
        const targetProp = window.matchMedia('(orientation: landscape) and (min-width: 800px) and (min-height: 521px)').matches
          ? 'width' : 'height';

        let revealed = false;
        const onMapRevealed = (e) => {
          if (e && e.propertyName !== targetProp) return;
          if (revealed) return;
          revealed = true;
          mapEl.removeEventListener('transitionend', onMapRevealed);
          triggerMapInit();
        };

        mapEl.addEventListener('transitionend', onMapRevealed);
        // Safety timeout in case transitionend is dropped or interrupted
        setTimeout(onMapRevealed, 450);
      }
    }

    requestAnimationFrame(() => {
      const navEl = document.getElementById('main-nav');
      const offset = (navEl ? navEl.offsetHeight : 60) + 12;
      let docTop = 0;
      for (let el = card; el; el = el.offsetParent) docTop += el.offsetTop + el.clientTop;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, docTop - offset), behavior: reduce ? 'auto' : 'smooth' });
    });
  } else {
    if (typeof window.destroyDayMap === 'function') window.destroyDayMap(card.id);
  }
}

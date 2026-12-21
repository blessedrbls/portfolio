/* =========================================================
   «Приміряйте на свій бізнес» — живий стенд на головній.
   Відвідувач обирає нішу й пише свою назву → поруч збирається сайт його бізнесу.
   Натискає там «Замовити» → заявка прилітає власнику в Telegram → той приймає її,
   і клієнт одразу бачить відповідь на сайті.
   Усе працює лише в браузері: нічого не надсилається і не зберігається.
   Модуль підвантажує main.js, коли блок наближається до екрана.
   ========================================================= */

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CONTACT = 'https://t.me/nonelyyo';
const FONTS = 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@700&family=Cormorant:wght@600&family=Oswald:wght@600&family=Playfair+Display:ital,wght@1,600&display=swap';

const L = (uk, en) => ({ uk, en });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Ілюстрації (намальовані кодом, без картинок) ---------- */
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn((i * 360) / n, i)).join('');

const flower = (x, y, k, c1, c2, core) => `<g transform="translate(${x} ${y}) scale(${k})">
  ${ring(9, (a) => `<ellipse rx="25" ry="58" cy="-62" fill="${c1}" transform="rotate(${a})"/>`)}
  ${ring(9, (a) => `<ellipse rx="18" ry="42" cy="-42" fill="${c2}" transform="rotate(${a + 20})"/>`)}
  <circle r="23" fill="${core}"/>${ring(10, (a) => `<circle r="3" cy="-14" fill="#133328" opacity=".5" transform="rotate(${a})"/>`)}
</g>`;

const ART = {
  coffee: `<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="196" fill="#fbf5ea"/><circle cx="200" cy="200" r="150" fill="#e3d3ba"/>
    <rect x="318" y="180" width="92" height="40" rx="20" fill="#b5481f" transform="rotate(-28 200 200)"/>
    <circle cx="200" cy="200" r="132" fill="#b5481f"/><circle cx="200" cy="200" r="116" fill="#6b3a20"/><circle cx="200" cy="200" r="108" fill="#8a4f2b"/>
    <g fill="none" stroke="#f3dfc1" stroke-linejoin="round" transform="rotate(-12 200 200)">
      ${[1, 0.72, 0.46, 0.22].map((k, i) => `<path stroke-width="${13 / k * (1 - i * 0.2)}" ${i === 3 ? 'fill="#f3dfc1"' : ''} transform="translate(200 ${214 - i * 3}) scale(${k})" d="M0 78C-34 50-82 22-82-22-82-60-30-74 0-38 30-74 82-60 82-22 82 22 34 50 0 78z"/>`).join('')}</g></svg>`,
  barber: `<svg viewBox="0 0 200 420"><defs><clipPath id="t-pole"><rect x="46" y="70" width="108" height="280"/></clipPath></defs>
    <circle cx="100" cy="30" r="22" fill="#d7a54a"/><rect x="34" y="46" width="132" height="28" rx="8" fill="#d7a54a"/><rect x="34" y="346" width="132" height="28" rx="8" fill="#d7a54a"/><path d="M58 374h84l-16 30H74z" fill="#d7a54a"/>
    <g clip-path="url(#t-pole)"><rect x="46" y="70" width="108" height="280" fill="#f2e8d8"/><g class="art-pole">
      ${Array.from({ length: 8 }, (_, i) => `<path d="M46 ${70 + i * 60}l108-62v28l-108 62z" fill="${i % 2 ? '#2f4a63' : '#b3301f'}"/>`).join('')}</g>
      <rect x="46" y="70" width="22" height="280" fill="#000" opacity=".16"/><rect x="126" y="70" width="10" height="280" fill="#fff" opacity=".35"/></g></svg>`,
  flowers: `<svg viewBox="0 0 400 400"><g stroke="#4f8a6b" stroke-width="7" fill="none" stroke-linecap="round"><path d="M236 170C240 260 214 330 190 420"/><path d="M112 262C126 320 150 360 168 420"/><path d="M330 300C300 340 250 370 214 420"/></g>
    <path d="M214 330c40-34 80-30 96-22-14 30-54 44-96 22zM150 356c-30-34-66-30-84-20 16 28 48 38 84 20z" fill="#3b7257"/>
    <g class="art-sway">${flower(234, 136, 1.12, '#ff9db0', '#ffc7d0', '#ffd98a')}${flower(98, 246, 0.72, '#f7e9e4', '#ffd3da', '#ffb54d')}${flower(330, 288, 0.62, '#e2607c', '#ff9db0', '#ffd98a')}</g></svg>`,
  pizza: `<svg viewBox="0 0 400 400"><g class="art-spin"><circle cx="200" cy="200" r="192" fill="#e9a94f"/><circle cx="200" cy="200" r="166" fill="#ffd98a"/>
    ${ring(14, (a, i) => `<circle cx="200" cy="${200 - 40 - (i % 3) * 38}" r="${17 - (i % 2) * 6}" fill="#fff0c4" transform="rotate(${a + 9} 200 200)"/>`)}
    ${ring(8, (a, i) => `<g transform="rotate(${a} 200 200)"><circle cx="200" cy="${i % 2 ? 78 : 128}" r="24" fill="#b3230f"/><circle cx="194" cy="${i % 2 ? 72 : 122}" r="5" fill="#e0593f"/><circle cx="207" cy="${i % 2 ? 84 : 134}" r="4" fill="#8d1809"/></g>`)}
    ${ring(5, (a) => `<path d="M200 60c16 12 16 32 0 46-16-14-16-34 0-46z" fill="#3f7d33" transform="rotate(${a + 24} 200 200)"/>`)}
    <g stroke="#d8371b" stroke-width="7">${ring(4, (a) => `<path d="M200 4V396" transform="rotate(${a / 2} 200 200)"/>`)}</g></g></svg>`,
  beauty: `<svg viewBox="0 0 400 400">${[['#8e2f5c', -34, 0.86], ['#c9577f', -17, 0.98], ['#f08aa0', 0, 1.06], ['#e8b04a', 17, 0.98], ['#5b2a4a', 34, 0.84]]
    .map(([c, a, k]) => `<g transform="rotate(${a} 200 470)"><g transform="translate(200 ${250 - k * 60}) scale(${k})"><rect x="-37" y="-128" width="74" height="250" rx="37" fill="#f8d9c9"/><path d="M-29-88C-29-146 29-146 29-88V6C29 26-29 26-29 6z" fill="${c}"/><path d="M-15-92c0-22 8-28 14-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></g></g>`).join('')}</svg>`,
  other: `<svg viewBox="0 0 400 400"><rect width="200" height="200" fill="#5b35e0"/><circle cx="100" cy="100" r="66" fill="#f4f4f1"/><path d="M200 0h200v200A200 200 0 0 1 200 0z" fill="#ffb02e"/>
    <rect y="200" width="200" height="200" fill="#111"/><path d="M0 400a200 200 0 0 1 200-200v200z" fill="#ff5c39"/><rect x="200" y="200" width="200" height="200" fill="#d9d2ff"/><g class="art-turn"><path d="M300 230l20 50 50 20-50 20-20 50-20-50-50-20 50-20z" fill="#5b35e0"/></g></svg>`,
};

/* ---------- Ніші. w — середня ширина літери шрифту (щоб назва завжди вміщалась) ---------- */
const NICHES = {
  coffee: {
    chip: L('Кав’ярня', 'Coffee shop'), name: L('Зерно', 'Grain'), tint: '#e08a52', w: 0.68, max: 13,
    tag: L('Свіжа кава дорогою на роботу', 'Fresh coffee on the way to work'),
    act: L('Замовити', 'Order'), menu: L('Меню', 'Menu'),
    items: [[L('Капучино', 'Cappuccino'), 95, 4], [L('Флет вайт', 'Flat white'), 110, 5], [L('Круасан', 'Croissant'), 85, 3]],
    ok: L('Готуємо! Забирайте за 10 хвилин', 'On it! Pick up in 10 minutes'),
  },
  barber: {
    chip: L('Барбершоп', 'Barbershop'), name: L('Бритва', 'Razor'), tint: '#d7a54a', w: 0.56, max: 17,
    tag: L('Стрижка без черги. Час обираєте самі', 'A haircut without the queue. You pick the time'),
    act: L('Записатись', 'Book'), menu: L('Послуги', 'Services'),
    items: [[L('Стрижка, 15:00', 'Haircut, 15:00'), 500, 25], [L('Борода, 16:30', 'Beard, 16:30'), 300, 15], [L('Комплекс, 18:00', 'Full set, 18:00'), 750, 38]],
    ok: L('Запис підтверджено, чекаємо на вас', 'Booking confirmed, see you soon'),
  },
  flowers: {
    chip: L('Квіти', 'Flowers'), name: L('Півонія', 'Peony'), tint: '#ff9db0', w: 0.6, max: 13,
    tag: L('Букети, які доїжджають свіжими', 'Bouquets that arrive fresh'),
    act: L('Замовити', 'Order'), menu: L('Букети', 'Bouquets'),
    items: [[L('Ранковий букет', 'Morning bouquet'), 890, 35], [L('25 троянд', '25 roses'), 1650, 60], [L('Польові квіти', 'Wildflowers'), 650, 26]],
    ok: L('Флорист уже збирає ваш букет', 'The florist is making your bouquet'),
  },
  pizza: {
    chip: L('Піцерія', 'Pizzeria'), name: L('Жар', 'Fuoco'), tint: '#ff6a3d', w: 0.98, max: 15,
    tag: L('Піца з печі за 30 хвилин у вас', 'From the oven to your door in 30 minutes'),
    act: L('Замовити', 'Order'), menu: L('Піца', 'Pizza'),
    items: [[L('Маргарита', 'Margherita'), 210, 9], [L('Пепероні', 'Pepperoni'), 260, 11], [L('Чотири сири', 'Four cheese'), 285, 12]],
    ok: L('Піца в печі, кур’єр буде за 30 хв', 'In the oven, with you in 30 minutes'),
  },
  beauty: {
    chip: L('Манікюр', 'Nail studio'), name: L('Глянець', 'Gloss'), tint: '#e070a8', w: 0.52, max: 16,
    tag: L('Манікюр, який тримається три тижні', 'A manicure that lasts three weeks'),
    act: L('Записатись', 'Book'), menu: L('Послуги', 'Services'),
    items: [[L('Манікюр, 11:00', 'Manicure, 11:00'), 600, 30], [L('Педикюр, 13:00', 'Pedicure, 13:00'), 750, 38], [L('Дизайн, 17:00', 'Nail art, 17:00'), 850, 42]],
    ok: L('Майстер чекає на вас', 'Your nail artist is expecting you'),
  },
  other: {
    chip: L('Інше', 'Something else'), name: L('Ваш бізнес', 'Your business'), tint: null, w: 0.66, max: 11,
    tag: L('Будь-яка справа, у якої є клієнти', 'Any business that has clients'),
    act: L('Замовити', 'Order'), menu: L('Послуги', 'Services'),
    items: [[L('Консультація', 'Consultation'), 400, 20], [L('Послуга', 'Service'), 900, 45], [L('Пакет «усе разом»', 'Full package'), 2400, 120]],
    ok: L('Дякуємо! Зв’яжемося за 5 хвилин', 'Thank you! We’ll call in 5 minutes'),
  },
};

const T = {
  uk: {
    bot: 'бот для власника', hello: (n) => `Вітаю! Я бот «${n}». Сюди приходитимуть заявки з вашого сайту.`,
    fresh: 'Нова заявка', client: 'Клієнт із сайту', yes: 'Прийняти', no: 'Відхилити',
    accepted: 'Прийнято. Клієнт уже бачить відповідь.', declined: 'Відхилено. Клієнта попереджено.',
    sending: 'Надсилаємо…', wait: 'Надіслано, чекаємо на відповідь', sorry: 'На жаль, зараз не можемо',
    cta: (n) => `Хочу таке для «${n}»`, msg: (n, k) => `Вітаю! Приміряв(-ла) на вашому сайті «${n}» (${k.toLowerCase()}). Хочу обговорити такий проєкт.`,
    money: (it) => `${it[1].toLocaleString('uk-UA')} ₴`,
  },
  en: {
    bot: 'owner’s bot', hello: (n) => `Hi! I’m the “${n}” bot. Orders from your website will arrive here.`,
    fresh: 'New request', client: 'Website visitor', yes: 'Accept', no: 'Decline',
    accepted: 'Accepted. The client can already see your reply.', declined: 'Declined. The client has been told.',
    sending: 'Sending…', wait: 'Sent, waiting for a reply', sorry: 'Sorry, we can’t right now',
    cta: (n) => `I want this for “${n}”`, msg: (n, k) => `Hi! I tried “${n}” (${k.toLowerCase()}) on your website. I’d like to discuss a project like this.`,
    money: (it) => `$${it[2]}`,
  },
};

// Назва → адреса сайту латиницею
const TR = { а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: 'iu', я: 'ia', ы: 'y', э: 'e', ё: 'e', ъ: '' };
const slug = (s) => [...s.toLowerCase()].map((c) => TR[c] ?? c).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site';

export function initTry(root, startLang) {
  const $ = (s) => root.querySelector(s);
  const stage = $('.try-stage');
  const screen = $('.try-screen');
  const chat = $('.try-chat');
  const input = $('.try-input');
  const chips = $('.try-chips');
  const cta = $('.try-cta');
  const steps = [...root.querySelectorAll('.try-steps li')];

  let lang = startLang;
  let key = 'coffee';
  let typed = '';          // назва, яку ввів відвідувач (порожньо — показуємо приклад)
  let order = 0;           // номер заявки
  let visible = false;
  const timers = new Set();
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, REDUCED ? Math.min(ms, 150) : ms); timers.add(id); };
  const niche = () => NICHES[key];
  const name = () => typed || niche().name[lang];
  const track = (what) => { try { window.goatcounter?.count?.({ path: `try-${what}`, title: 'Try it', event: true }); } catch (e) { /* статистика — не критично */ } };

  if (!document.getElementById('try-fonts')) {
    const l = document.createElement('link');
    Object.assign(l, { id: 'try-fonts', rel: 'stylesheet', href: FONTS });
    document.head.appendChild(l);
  }

  /* ---------- Сайт бізнесу ---------- */
  const siteHTML = () => {
    const n = niche();
    return `<div class="ts" data-n="${key}">
      <div class="ts-top"><b class="ts-logo" data-name></b><span>${n.menu[lang]}</span></div>
      <div class="ts-art" aria-hidden="true">${ART[key]}</div>
      <div class="ts-hero"><p class="ts-name" data-name></p><p class="ts-tag">${n.tag[lang]}</p></div>
      <ul class="ts-items" role="list">${n.items.map((it, i) => `<li><span class="ts-item">${it[0][lang]}</span><span class="ts-price">${T[lang].money(it)}</span>
        <button type="button" class="ts-buy" data-i="${i}">${n.act[lang]}<span class="sr-only">: ${it[0][lang]}</span></button></li>`).join('')}</ul>
      <p class="ts-toast" role="status"></p></div>`;
  };

  function paintName() {
    const v = name();
    root.querySelectorAll('.ts [data-name], .try-peer').forEach((el) => { el.textContent = v; });
    $('.try-ava').textContent = [...v.trim()][0]?.toUpperCase() || '•';
    $('.try-url').textContent = `${slug(v)}.com.ua`;
    cta.querySelector('.try-cta-text').textContent = T[lang].cta(v);
    cta.href = `${CONTACT}?text=${encodeURIComponent(T[lang].msg(v, niche().chip[lang]))}`;
    // Розмір назви (у частках ширини екрана сайту): найбільший, за якого жодне слово не рветься
    // і вся назва разом із перенесеннями вміщається над списком товарів
    const words = v.split(/\s+/).map((x) => [...x].length);
    const fit = (width, height, max) => {
      for (let fs = max; fs > 3; fs -= 0.25) {
        const line = width / (fs * niche().w);
        let rows = 1; let used = 0;
        words.forEach((n) => { if (used && used + 1 + n > line) { rows++; used = n; } else used += (used ? 1 : 0) + n; });
        if (Math.max(...words) <= line && rows * fs <= height) return `${fs}cqw`;
      }
      return '3cqw';
    };
    root.querySelectorAll('.ts').forEach((el) => {
      el.style.setProperty('--fs', fit(50, 19, niche().max));
      el.style.setProperty('--fs-m', fit(59, 21, 17));
    });
  }

  function paintSite(from) {
    const old = screen.lastElementChild;
    screen.insertAdjacentHTML('beforeend', siteHTML());
    const now = screen.lastElementChild;
    paintName();
    if (!old) return;
    old.inert = true;
    if (REDUCED || !now.animate) { [...screen.children].forEach((c) => c !== now && c.remove()); return; }
    // Новий сайт «розливається» колом від натиснутої кнопки
    const r = screen.getBoundingClientRect();
    const x = from ? Math.min(r.width, Math.max(0, from.left + from.width / 2 - r.left)) : r.width / 2;
    now.animate([{ clipPath: `circle(0px at ${x}px 0px)` }, { clipPath: `circle(${Math.hypot(r.width, r.height)}px at ${x}px 0px)` }], { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)' })
      .finished.catch(() => {}).then(() => { [...screen.children].forEach((c) => { if (c !== screen.lastElementChild) c.remove(); }); });
  }

  const toast = (text, state) => {
    const el = screen.lastElementChild?.querySelector('.ts-toast');
    if (!el) return;
    el.textContent = text;
    el.dataset.state = state;
  };

  /* ---------- Telegram власника ---------- */
  function say(html, cls = '') {
    chat.insertAdjacentHTML('beforeend', `<div class="try-msg ${cls}">${html}</div>`);
    while (chat.children.length > 8) chat.firstElementChild.remove();
    chat.scrollTo({ top: chat.scrollHeight, behavior: REDUCED ? 'auto' : 'smooth' });
    return chat.lastElementChild;
  }
  const resetChat = () => {
    timers.forEach(clearTimeout); timers.clear();
    chat.innerHTML = '';
    say(`<span data-hello>${esc(T[lang].hello(name()))}</span>`);
    step(0);
  };

  // Які з трьох кроків уже пройдено
  const step = (n) => steps.forEach((li, i) => { li.classList.toggle('is-done', i < n); li.classList.toggle('is-now', i === n); });

  // Заявка «летить» із сайту в телефон
  function fly(fromEl, done) {
    if (REDUCED || !stage.animate) { done(); return; }
    const s = stage.getBoundingClientRect();
    const a = fromEl.getBoundingClientRect();
    const b = chat.getBoundingClientRect();
    const dot = document.createElement('i');
    dot.className = 'try-dot';
    stage.appendChild(dot);
    const p = (r, k = 0.5) => [r.left + r.width / 2 - s.left, r.top + r.height * k - s.top];
    const [x0, y0] = p(a); const [x1, y1] = p(b, 0.7);
    const lift = Math.min(150, 60 + Math.abs(x1 - x0) * 0.2);
    const frames = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      return { transform: `translate(${x0 + (x1 - x0) * t}px, ${y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * lift}px) scale(${1 + Math.sin(Math.PI * t) * 0.8})` };
    });
    dot.animate(frames, { duration: 620, easing: 'cubic-bezier(.45,0,.4,1)' }).finished.catch(() => {}).then(() => { dot.remove(); done(); });
  }

  function buy(btn) {
    const it = niche().items[+btn.dataset.i];
    const id = ++order;
    const forKey = key;
    const t = T[lang];
    btn.classList.add('is-sent');
    later(() => btn.classList.remove('is-sent'), 900);
    root.classList.add('is-used');
    // На телефоні чат власника нижче сайту — підводимо екран так, щоб було видно, як прилітає заявка
    if (stage.getBoundingClientRect().bottom > innerHeight && innerWidth <= 900) stage.scrollIntoView({ block: 'end', behavior: REDUCED ? 'auto' : 'smooth' });
    toast(t.sending, 'wait');
    step(1);
    track(`order-${key}`);
    fly(btn, () => {
      if (forKey !== key) return; // встигли перемкнути нішу
      toast(t.wait, 'wait');
      const m = say(`<b>${t.fresh} №${id}</b><br>${esc(it[0][lang])}, ${t.money(it)}<br><span class="try-dim">${t.client}</span>
        <span class="try-acts"><button type="button" data-ok="1">${t.yes}</button><button type="button" data-ok="0">${t.no}</button></span>`, 'is-order');
      const phone = $('.try-phone');
      if (!REDUCED) phone.animate?.([0, -5, 5, -4, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380 });
      window.__sphere?.burst(0.55);
      m.querySelector('.try-acts').addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const ok = b.dataset.ok === '1';
        m.querySelector('.try-acts').remove();
        m.classList.add(ok ? 'is-ok' : 'is-no');
        say(ok ? T[lang].accepted : T[lang].declined, 'is-note');
        toast(ok ? niche().ok[lang] : T[lang].sorry, ok ? 'ok' : 'no');
        step(ok ? 3 : 0);
        if (ok) { root.classList.add('is-won'); window.__sphere?.burst(0.9); track('accept'); }
      });
    });
  }

  /* ---------- Події ---------- */
  screen.addEventListener('click', (e) => { const b = e.target.closest('.ts-buy'); if (b) buy(b); });
  input.addEventListener('input', () => {
    typed = input.value.replace(/\s+/g, ' ').trimStart().slice(0, 24).trimEnd();
    paintName();
    const hello = chat.querySelector('[data-hello]');
    if (hello) hello.textContent = T[lang].hello(name());
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') input.blur(); });
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.dataset.k === key) return;
    key = b.dataset.k;
    root.classList.remove('is-won');
    paintChips();
    input.placeholder = niche().name[lang];
    paintSite(b.getBoundingClientRect());
    resetChat();
    if (visible) window.__sphere?.tint(niche().tint);
    track(`niche-${key}`);
  });
  cta.addEventListener('click', () => track('cta'));

  function paintChips() {
    if (!chips.children.length) chips.innerHTML = Object.keys(NICHES).map((k) => `<button type="button" data-k="${k}"></button>`).join('');
    [...chips.children].forEach((b) => { b.textContent = NICHES[b.dataset.k].chip[lang]; b.setAttribute('aria-pressed', String(b.dataset.k === key)); });
  }

  // Поки блок на екрані — сфера в кольорі обраної ніші; анімації ілюстрацій поза екраном на паузі
  const io = new IntersectionObserver(([en]) => {
    if (!root.isConnected) { io.disconnect(); return; }
    visible = en.isIntersecting;
    root.classList.toggle('is-live', visible);
    window.__sphere?.tint(visible ? niche().tint : null);
  }, { rootMargin: '-35% 0px -35% 0px' });
  io.observe(stage);

  function setLang(next) {
    lang = next;
    root.classList.remove('is-won');
    screen.innerHTML = '';
    $('.try-role').textContent = T[lang].bot;
    input.placeholder = niche().name[lang];
    paintChips();
    paintSite();
    resetChat();
  }
  setLang(lang);
  return { setLang };
}

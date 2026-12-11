(() => {
  'use strict';

  /* =========================================================
     Constants & Metadata
  ========================================================= */
  const CATEGORIES = [
    { id: 'top', label: '上衣', emoji: '👕' },
    { id: 'bottom', label: '下装', emoji: '👖' },
    { id: 'outer', label: '外套', emoji: '🧥' },
    { id: 'shoes', label: '鞋子', emoji: '👟' },
    { id: 'acc', label: '配饰', emoji: '🧢' }
  ];

  const WARMTHS = [
    { id: 'light', label: '薄款', hint: '偏热/室内' },
    { id: 'medium', label: '适中', hint: '春秋温和' },
    { id: 'warm', label: '厚款', hint: '偏冷/冬天' }
  ];

  const WEATHERS = [
    { id: 'sunny', emoji: '☀️', label: '晴天' },
    { id: 'cloudy', emoji: '⛅', label: '多云' },
    { id: 'rainy', emoji: '🌧️', label: '下雨' },
    { id: 'windy', emoji: '💨', label: '大风' }
  ];

  const TEMPS = [
    { id: 'cool', emoji: '❄️', label: '偏冷', prefer: ['warm', 'medium'] },
    { id: 'mild', emoji: '🌤️', label: '适中', prefer: ['medium'] },
    { id: 'hot', emoji: '☀️', label: '偏热', prefer: ['light'] }
  ];

  const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

  /* =========================================================
     Cute Hand-Crafted SVG Garment Illustrations (Starter Demo)
  ========================================================= */
  function svgUri(svg) {
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
  }

  function makeSweatshirtSvg(color, collar, motif) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        <path d="M58 50 L30 78 L46 96 L58 84 L58 152 Q58 158 64 158 L136 158 Q142 158 142 152 L142 84 L154 96 L170 78 L142 50 L122 44 Q100 60 78 44 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M78 44 Q100 62 122 44" fill="none" stroke="${collar}" stroke-width="7" stroke-linecap="round"/>
        <rect x="60" y="147" width="80" height="9" rx="4" fill="${collar}" opacity="0.55"/>
        ${motif}
      </svg>
    `);
  }

  function makeTeeSvg(color, stripeColor, motif) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        <path d="M62 52 L34 72 L48 92 L62 84 L62 154 L138 154 L138 84 L152 92 L166 72 L138 52 L120 46 Q100 60 80 46 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
        ${stripeColor ? `<line x1="64" y1="90" x2="136" y2="90" stroke="${stripeColor}" stroke-width="6"/><line x1="64" y1="112" x2="136" y2="112" stroke="${stripeColor}" stroke-width="6"/><line x1="64" y1="134" x2="136" y2="134" stroke="${stripeColor}" stroke-width="6"/>` : ''}
        ${motif || ''}
      </svg>
    `);
  }

  function makePantsSvg(color, accent, isOverall) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        ${isOverall ? `<rect x="70" y="34" width="12" height="36" rx="5" fill="${color}" stroke="#2C2723" stroke-width="3"/><rect x="118" y="34" width="12" height="36" rx="5" fill="${color}" stroke="#2C2723" stroke-width="3"/><rect x="66" y="58" width="68" height="32" rx="8" fill="${color}" stroke="#2C2723" stroke-width="3.5"/><circle cx="76" cy="68" r="4" fill="#F2C14E"/><circle cx="124" cy="68" r="4" fill="#F2C14E"/>` : ''}
        <path d="M64 ${isOverall ? 82 : 52} L136 ${isOverall ? 82 : 52} L142 162 L112 162 L100 108 L88 162 L58 162 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
        ${!isOverall ? `<rect x="64" y="52" width="72" height="12" rx="4" fill="${accent}" opacity="0.65"/>` : ''}
        <path d="M74 96 Q84 106 94 96" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <path d="M106 96 Q116 106 126 96" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `);
  }

  function makeSkirtSvg(color, dotColor) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        <rect x="66" y="56" width="68" height="14" rx="6" fill="${dotColor}" stroke="#2C2723" stroke-width="3"/>
        <path d="M66 70 L134 70 L156 148 Q100 160 44 148 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="82" cy="96" r="5" fill="${dotColor}" opacity="0.8"/>
        <circle cx="116" cy="100" r="5" fill="${dotColor}" opacity="0.8"/>
        <circle cx="70" cy="128" r="5" fill="${dotColor}" opacity="0.8"/>
        <circle cx="102" cy="126" r="5" fill="${dotColor}" opacity="0.8"/>
        <circle cx="132" cy="130" r="5" fill="${dotColor}" opacity="0.8"/>
      </svg>
    `);
  }

  function makeCoatSvg(color, lining, puffy) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        <path d="M60 46 Q100 32 140 46 L168 82 L152 104 L142 94 L144 158 L56 158 L58 94 L48 104 L32 82 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="100" y1="54" x2="100" y2="158" stroke="#2C2723" stroke-width="3"/>
        ${puffy ? `<line x1="60" y1="88" x2="140" y2="88" stroke="${lining}" stroke-width="3" opacity="0.5"/><line x1="58" y1="114" x2="142" y2="114" stroke="${lining}" stroke-width="3" opacity="0.5"/><line x1="57" y1="138" x2="143" y2="138" stroke="${lining}" stroke-width="3" opacity="0.5"/>` : ''}
        <circle cx="90" cy="78" r="4" fill="${lining}"/>
        <circle cx="90" cy="104" r="4" fill="${lining}"/>
        <circle cx="90" cy="130" r="4" fill="${lining}"/>
      </svg>
    `);
  }

  function makeShoeSvg(color, sole, isBoot) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        ${isBoot
          ? `<path d="M66 56 L108 56 L112 114 L144 122 Q156 126 156 142 L58 142 L62 112 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
             <rect x="56" y="138" width="102" height="12" rx="6" fill="${sole}" stroke="#2C2723" stroke-width="3"/>`
          : `<path d="M52 94 L88 86 L108 106 L146 114 Q160 118 158 136 L48 136 Q44 116 52 94 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5" stroke-linejoin="round"/>
             <rect x="46" y="132" width="114" height="12" rx="6" fill="${sole}" stroke="#2C2723" stroke-width="3"/>
             <rect x="86" y="102" width="24" height="7" rx="3.5" fill="${sole}" stroke="#2C2723" stroke-width="2.5"/>`
        }
      </svg>
    `);
  }

  function makeHatSvg(color, pom, isBeanie) {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" rx="28" fill="#FAF5EC"/>
        ${isBeanie
          ? `<circle cx="100" cy="54" r="14" fill="${pom}" stroke="#2C2723" stroke-width="3"/>
             <path d="M54 128 Q54 66 100 66 Q146 66 146 128 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5"/>
             <rect x="48" y="116" width="104" height="22" rx="10" fill="${pom}" stroke="#2C2723" stroke-width="3.5"/>`
          : `<path d="M62 112 Q64 68 100 68 Q136 68 138 112 Z" fill="${color}" stroke="#2C2723" stroke-width="3.5"/>
             <path d="M36 124 Q100 104 164 124 Q100 140 36 124 Z" fill="${pom}" stroke="#2C2723" stroke-width="3.5"/>`
        }
      </svg>
    `);
  }

  function createDemoItems() {
    return [
      { id: 'demo-top-1', name: '小太阳卫衣', category: 'top', warmth: 'medium', laundry: false, isDemo: true, image: makeSweatshirtSvg('#E8856A', '#C96348', '<circle cx="116" cy="94" r="13" fill="#F4C95D" stroke="#2C2723" stroke-width="2.5"/><circle cx="112" cy="93" r="1.8" fill="#2C2723"/><circle cx="120" cy="93" r="1.8" fill="#2C2723"/><path d="M113 98 Q116 101 119 98" fill="none" stroke="#2C2723" stroke-width="2" stroke-linecap="round"/>') },
      { id: 'demo-top-2', name: '海盐条纹长袖', category: 'top', warmth: 'medium', laundry: false, isDemo: true, image: makeTeeSvg('#FFFDF8', '#6B9AC4', '') },
      { id: 'demo-top-3', name: '牛油果短袖T恤', category: 'top', warmth: 'light', laundry: false, isDemo: true, image: makeTeeSvg('#9CC5A1', '', '<circle cx="100" cy="100" r="14" fill="#F4C95D" stroke="#2C2723" stroke-width="2.5"/>') },
      { id: 'demo-top-4', name: '软绵羊羔毛衣', category: 'top', warmth: 'warm', laundry: false, isDemo: true, image: makeSweatshirtSvg('#F3DFC1', '#D6B88D', '<path d="M84 96 Q100 84 116 96" fill="none" stroke="#B68B5A" stroke-width="4" stroke-linecap="round"/>') },

      { id: 'demo-bot-1', name: '牛仔背带裤', category: 'bottom', warmth: 'medium', laundry: false, isDemo: true, image: makePantsSvg('#6E95B8', '#4E7294', true) },
      { id: 'demo-bot-2', name: '燕麦针织运动裤', category: 'bottom', warmth: 'medium', laundry: false, isDemo: true, image: makePantsSvg('#D8C7B4', '#B5A18B', false) },
      { id: 'demo-bot-3', name: '草莓波点半身裙', category: 'bottom', warmth: 'light', laundry: false, isDemo: true, image: makeSkirtSvg('#F4B4C0', '#E06B82') },
      { id: 'demo-bot-4', name: '加绒焦糖休闲裤', category: 'bottom', warmth: 'warm', laundry: false, isDemo: true, image: makePantsSvg('#B57A50', '#8F5B37', false) },

      { id: 'demo-out-1', name: '卡其小熊风衣', category: 'outer', warmth: 'medium', laundry: false, isDemo: true, image: makeCoatSvg('#D7B58C', '#7D5A38', false) },
      { id: 'demo-out-2', name: '森林绿轻羽绒', category: 'outer', warmth: 'warm', laundry: false, isDemo: true, image: makeCoatSvg('#639A7E', '#3D6B53', true) },
      { id: 'demo-out-3', name: '云朵防晒开衫', category: 'outer', warmth: 'light', laundry: false, isDemo: true, image: makeCoatSvg('#CFE3F5', '#87B2D9', false) },

      { id: 'demo-sho-1', name: '小白魔术贴运动鞋', category: 'shoes', warmth: 'medium', laundry: false, isDemo: true, image: makeShoeSvg('#FFFFFF', '#E26D4F', false) },
      { id: 'demo-sho-2', name: '小鸭黄色雨靴', category: 'shoes', warmth: 'medium', laundry: false, isDemo: true, image: makeShoeSvg('#F4C95D', '#D99B26', true) },

      { id: 'demo-acc-1', name: '奶酪渔夫帽', category: 'acc', warmth: 'light', laundry: false, isDemo: true, image: makeHatSvg('#F6E0B5', '#E8C589', false) },
      { id: 'demo-acc-2', name: '毛球针织小帽', category: 'acc', warmth: 'warm', laundry: false, isDemo: true, image: makeHatSvg('#D96B52', '#F7EAD9', true) }
    ];
  }

  /* =========================================================
     Date Utilities
  ========================================================= */
  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(date, days) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + days);
    return d;
  }

  function getMonday(baseDate, weekOffset = 0) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    const day = d.getDay(); // 0=Sun, 1=Mon
    const diffToMon = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diffToMon + weekOffset * 7);
    return d;
  }

  function formatMD(date) {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function getWeekdayLabel(date) {
    const idx = date.getDay() === 0 ? 6 : date.getDay() - 1;
    return WEEKDAYS[idx];
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  /* =========================================================
     Storage Layer (IndexedDB with localStorage Fallback)
  ========================================================= */
  const DB_NAME = 'kid_wardrobe_pwa_db';
  const STORE_NAME = 'state';
  const LS_KEY = 'kid_wardrobe_pwa_fallback_v1';

  const Storage = {
    db: null,
    async init() {
      if (!('indexedDB' in window)) return;
      try {
        this.db = await new Promise((resolve, reject) => {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              db.createObjectStore(STORE_NAME);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      } catch (e) {
        this.db = null;
      }
    },
    async load() {
      if (this.db) {
        try {
          const data = await new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).get('app_state');
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
          });
          if (data) return data;
        } catch (e) { /* fallback below */ }
      }
      try {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },
    async save(payload) {
      if (this.db) {
        try {
          await new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(payload, 'app_state');
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
          return;
        } catch (e) { /* fallback */ }
      }
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(payload));
      } catch (e) {
        showToast('本地存储空间不足，建议先导出备份或删掉旧照片');
      }
    }
  };

  /* =========================================================
     Application State
  ========================================================= */
  const today = new Date();
  const isWeekendPlanningDay = today.getDay() === 0 || today.getDay() === 5 || today.getDay() === 6;

  let state = {
    kidName: '小宝',
    stars: 3,
    items: [],
    plans: {}, // dateKey -> { weather, temp, slots: {top,bottom,outer,shoes,acc}, liked, wornSlots: [], starClaimed }
    seeded: false
  };

  let ui = {
    activeTab: 'planner',
    weekOffset: isWeekendPlanningDay ? 1 : 0,
    wardrobeCat: 'all',
    wardrobeWarmth: 'all',
    morningOffset: 0, // 0=today, 1=tomorrow
    studioDateKey: null,
    studioCategory: 'top',
    uploadQueue: [], // [{ dataUrl }]
    editingItemId: null,
    draftCat: 'top',
    draftWarmth: 'medium'
  };

  function seedInitialState() {
    const items = createDemoItems();
    const todayKey = toDateKey(today);
    const nextMon = getMonday(today, 1);

    const plans = {};
    plans[todayKey] = {
      weather: 'sunny',
      temp: 'mild',
      slots: { top: 'demo-top-1', bottom: 'demo-bot-1', outer: 'demo-out-1', shoes: 'demo-sho-1', acc: '' },
      liked: true,
      wornSlots: [],
      starClaimed: false
    };
    plans[toDateKey(addDays(nextMon, 0))] = {
      weather: 'sunny',
      temp: 'mild',
      slots: { top: 'demo-top-1', bottom: 'demo-bot-1', outer: 'demo-out-1', shoes: 'demo-sho-1', acc: '' },
      liked: true,
      wornSlots: [],
      starClaimed: false
    };
    plans[toDateKey(addDays(nextMon, 1))] = {
      weather: 'rainy',
      temp: 'cool',
      slots: { top: 'demo-top-4', bottom: 'demo-bot-4', outer: 'demo-out-2', shoes: 'demo-sho-2', acc: 'demo-acc-2' },
      liked: false,
      wornSlots: [],
      starClaimed: false
    };
    plans[toDateKey(addDays(nextMon, 2))] = {
      weather: 'cloudy',
      temp: 'mild',
      slots: { top: 'demo-top-2', bottom: 'demo-bot-2', outer: 'demo-out-1', shoes: 'demo-sho-1', acc: '' },
      liked: true,
      wornSlots: [],
      starClaimed: false
    };

    state.items = items;
    state.plans = plans;
    state.seeded = true;
  }

  function getPlan(dateKey) {
    if (!state.plans[dateKey]) {
      state.plans[dateKey] = {
        weather: 'sunny',
        temp: 'mild',
        slots: { top: '', bottom: '', outer: '', shoes: '', acc: '' },
        liked: false,
        wornSlots: [],
        starClaimed: false
      };
    }
    return state.plans[dateKey];
  }

  function getItemById(id) {
    if (!id) return null;
    return state.items.find((it) => it.id === id) || null;
  }

  function getFilledSlotEntries(plan) {
    if (!plan || !plan.slots) return [];
    return CATEGORIES.map((cat) => ({ cat, item: getItemById(plan.slots[cat.id]) })).filter((x) => x.item);
  }

  function isDayPlanned(plan) {
    if (!plan || !plan.slots) return false;
    return Boolean(getItemById(plan.slots.top) || getItemById(plan.slots.bottom));
  }

  async function persist() {
    await Storage.save(state);
  }

  /* =========================================================
     Toast & Confetti
  ========================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function burstConfetti() {
    const layer = document.getElementById('confetti-layer');
    const colors = ['#E26D4F', '#F2C14E', '#4B9477', '#4D88C4', '#D95B7A'];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${15 + Math.random() * 70}%`;
      piece.style.top = `${12 + Math.random() * 20}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.2}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1400);
    }
  }

  /* =========================================================
     Image Compression Pipeline (iPhone Camera / Album)
  ========================================================= */
  function compressImageFile(file, maxSize = 680) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('读取图片失败'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('解析图片失败'));
        img.onload = () => {
          let { width, height } = img;
          const scale = Math.min(1, maxSize / Math.max(width, height));
          width = Math.round(width * scale);
          height = Math.round(height * scale);

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FAF5EC';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* =========================================================
     Smart Outfit Picker Logic
  ========================================================= */
  function pickRandomOutfitForDay(dateKey, excludeIds = new Set()) {
    const plan = getPlan(dateKey);
    const tempObj = TEMPS.find((t) => t.id === plan.temp) || TEMPS[1];
    const prefer = tempObj.prefer;

    const chooseFrom = (catId, optional = false) => {
      const available = state.items.filter((it) => it.category === catId && !it.laundry);
      if (!available.length) return '';
      if (optional && plan.temp === 'hot' && catId === 'outer') return '';
      if (optional && catId === 'acc' && Math.random() < 0.45) return '';

      let pool = available.filter((it) => prefer.includes(it.warmth) && !excludeIds.has(it.id));
      if (!pool.length) pool = available.filter((it) => prefer.includes(it.warmth));
      if (!pool.length) pool = available.filter((it) => !excludeIds.has(it.id));
      if (!pool.length) pool = available;
      return pool[Math.floor(Math.random() * pool.length)].id;
    };

    plan.slots = {
      top: chooseFrom('top'),
      bottom: chooseFrom('bottom'),
      outer: chooseFrom('outer', true),
      shoes: chooseFrom('shoes'),
      acc: chooseFrom('acc', true)
    };
    plan.wornSlots = [];
    plan.starClaimed = false;
  }

  /* =========================================================
     Render Functions
  ========================================================= */
  function renderHeader() {
    document.getElementById('app-title').textContent = `${state.kidName}的每日衣橱`;
    document.getElementById('star-count-num').textContent = String(state.stars);

    const hasDemo = state.items.some((it) => it.isDemo);
    const banner = document.getElementById('demo-banner');
    banner.style.display = hasDemo && ui.activeTab !== 'settings' ? 'flex' : 'none';
  }

  function renderPlanner() {
    const mon = getMonday(today, ui.weekOffset);
    const sun = addDays(mon, 6);
    const todayKey = toDateKey(today);

    let weekTitle = '自定义周';
    let badgeText = '';
    if (ui.weekOffset === 0) {
      weekTitle = '本周穿搭';
      badgeText = '进行中';
    } else if (ui.weekOffset === 1) {
      weekTitle = '下周穿搭';
      badgeText = '周末提前排';
    } else if (ui.weekOffset === -1) {
      weekTitle = '上周记录';
      badgeText = '回顾';
    } else if (ui.weekOffset > 1) {
      weekTitle = `${ui.weekOffset} 周后`;
      badgeText = '提前规划';
    } else {
      weekTitle = `${Math.abs(ui.weekOffset)} 周前`;
      badgeText = '历史';
    }

    document.getElementById('week-label').textContent = weekTitle;
    document.getElementById('week-badge').textContent = badgeText;
    document.getElementById('week-range').textContent = `${formatMD(mon)} – ${formatMD(sun)}`;

    document.getElementById('btn-this-week').classList.toggle('active', ui.weekOffset === 0);
    document.getElementById('btn-jump-next-week').classList.toggle('active', ui.weekOffset === 1);

    const grid = document.getElementById('week-grid');
    grid.innerHTML = '';

    let plannedCount = 0;

    for (let i = 0; i < 7; i++) {
      const date = addDays(mon, i);
      const key = toDateKey(date);
      const plan = state.plans[key];
      const entries = getFilledSlotEntries(plan);
      const planned = isDayPlanned(plan);
      if (planned) plannedCount++;

      const weatherObj = WEATHERS.find((w) => w.id === (plan?.weather || 'sunny')) || WEATHERS[0];
      const tempObj = TEMPS.find((t) => t.id === (plan?.temp || 'mild')) || TEMPS[1];

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `day-card${key === todayKey ? ' is-today' : ''}${planned ? ' is-complete' : ''}`;
      card.addEventListener('click', () => openStudio(key));

      const thumbsHtml = entries.length
        ? entries.slice(0, 4).map(({ cat, item }) => `
            <div class="mini-thumb">
              <img src="${item.image}" alt="${escapeHtml(item.name)}" style="object-fit:contain;padding:2px;" />
              <span class="mini-thumb-tag">${cat.label}</span>
            </div>
          `).join('')
        : `<div class="day-empty-cta"><strong>+ 挑这一套</strong>和${escapeHtml(state.kidName)}一起选</div>`;

      const footLeft = entries.length
        ? `${entries.length} 件单品${entries.length > 4 ? '…' : ''}`
        : '还没安排';
      const footRight = plan?.starClaimed
        ? '⭐ 已穿打卡'
        : plan?.liked
          ? '❤️ 宝宝点赞'
          : planned ? '点击微调' : '去搭配 ›';

      card.innerHTML = `
        <div class="day-card-head">
          <div>
            <div class="day-name">
              <span>${WEEKDAYS[i]}</span>
              ${key === todayKey ? '<span class="pill pill-accent" style="padding:1px 6px;font-size:11px;">今天</span>' : ''}
            </div>
            <div class="day-date">${formatMD(date)}</div>
          </div>
          <span class="day-weather-chip">${weatherObj.emoji} ${tempObj.label}</span>
        </div>
        <div class="day-collage${entries.length ? ' has-items' : ''}">
          ${thumbsHtml}
        </div>
        <div class="day-card-foot">
          <span>${footLeft}</span>
          <span style="font-weight:600;color:${plan?.liked || plan?.starClaimed ? 'var(--accent)' : 'var(--ink-muted)'};">${footRight}</span>
        </div>
      `;
      grid.appendChild(card);
    }

    document.getElementById('week-progress-text').innerHTML = `已排好 <strong>${plannedCount} / 7</strong> 天`;
    document.getElementById('week-progress-fill').style.width = `${Math.round((plannedCount / 7) * 100)}%`;
    document.getElementById('week-done-pill').style.display = plannedCount === 7 ? 'inline-flex' : 'none';
  }

  function renderWardrobe() {
    // Category chips
    const catWrap = document.getElementById('wardrobe-cat-filters');
    const allCats = [{ id: 'all', label: '全部', emoji: '✨' }, ...CATEGORIES];
    catWrap.innerHTML = allCats.map((c) => {
      const count = c.id === 'all' ? state.items.length : state.items.filter((i) => i.category === c.id).length;
      return `<button type="button" class="chip${ui.wardrobeCat === c.id ? ' active' : ''}" data-cat="${c.id}">${c.emoji} ${c.label} (${count})</button>`;
    }).join('');
    catWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.wardrobeCat = btn.dataset.cat;
        renderWardrobe();
      });
    });

    // Warmth chips
    const warmthWrap = document.getElementById('wardrobe-warmth-filters');
    const allWarmths = [{ id: 'all', label: '不限厚薄' }, ...WARMTHS];
    warmthWrap.innerHTML = allWarmths.map((w) =>
      `<button type="button" class="chip chip-sm${ui.wardrobeWarmth === w.id ? ' active' : ''}" data-w="${w.id}">${w.label}</button>`
    ).join('');
    warmthWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.wardrobeWarmth = btn.dataset.w;
        renderWardrobe();
      });
    });

    // Filtered items
    const filtered = state.items.filter((it) => {
      if (ui.wardrobeCat !== 'all' && it.category !== ui.wardrobeCat) return false;
      if (ui.wardrobeWarmth !== 'all' && it.warmth !== ui.wardrobeWarmth) return false;
      return true;
    });

    document.getElementById('wardrobe-count-label').textContent = `显示 ${filtered.length} 件`;

    const grid = document.getElementById('wardrobe-grid');
    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <div class="empty-emoji">🧺</div>
          <h3>这个分类还没有衣服</h3>
          <p>点击上方「拍照入库」或「相册多选」，把宝宝的衣服拍进来吧！</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = '';
    filtered.forEach((item) => {
      const cat = CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[0];
      const warmth = WARMTHS.find((w) => w.id === item.warmth) || WARMTHS[1];

      const card = document.createElement('div');
      card.className = `item-card${item.laundry ? ' in-laundry' : ''}`;
      card.innerHTML = `
        <div class="item-photo-wrap" data-action="edit">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" style="object-fit:contain;padding:6px;" />
          <span class="item-badge-top">${cat.emoji} ${warmth.label}</span>
          ${item.laundry ? '<div class="laundry-ribbon">🫧 清洗中</div>' : ''}
        </div>
        <div class="item-body">
          <div class="item-title" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
          <div class="item-meta-row">
            <span>${cat.label}</span>
            <button type="button" class="laundry-toggle${item.laundry ? ' active' : ''}" data-action="laundry">
              ${item.laundry ? '洗好啦' : '🧺 待洗'}
            </button>
          </div>
        </div>
      `;
      card.querySelector('[data-action="edit"]').addEventListener('click', () => openEditItemModal(item.id));
      card.querySelector('[data-action="laundry"]').addEventListener('click', async () => {
        item.laundry = !item.laundry;
        await persist();
        renderWardrobe();
        showToast(item.laundry ? `已把「${item.name}」放进洗衣篮` : `「${item.name}」洗干净可以穿啦！`);
      });
      grid.appendChild(card);
    });
  }

  function renderMorning() {
    const targetDate = addDays(today, ui.morningOffset);
    const key = toDateKey(targetDate);
    const plan = state.plans[key];
    const entries = getFilledSlotEntries(plan);

    document.getElementById('btn-morning-today').classList.toggle('active', ui.morningOffset === 0);
    document.getElementById('btn-morning-tomorrow').classList.toggle('active', ui.morningOffset === 1);

    const dayWord = ui.morningOffset === 0 ? '今天' : '明天';
    const weatherObj = WEATHERS.find((w) => w.id === (plan?.weather || 'sunny')) || WEATHERS[0];
    const tempObj = TEMPS.find((t) => t.id === (plan?.temp || 'mild')) || TEMPS[1];

    document.getElementById('morning-greeting').textContent =
      ui.morningOffset === 0 ? `早安，${state.kidName}！${weatherObj.emoji}` : `明天穿什么？${weatherObj.emoji}`;
    document.getElementById('morning-sub').textContent =
      `${formatMD(targetDate)} ${getWeekdayLabel(targetDate)} · ${weatherObj.label}（${tempObj.label}）`;

    const container = document.getElementById('morning-content');
    if (!entries.length) {
      container.innerHTML = `
        <div class="card empty-state">
          <div class="empty-emoji">🤔</div>
          <h3>${dayWord}还没有排好穿搭</h3>
          <p>现在和${escapeHtml(state.kidName)}一起挑一套喜欢的吧！</p>
          <button id="btn-morning-pick" class="btn btn-primary" type="button">👗 去挑${dayWord}的穿搭</button>
        </div>
      `;
      document.getElementById('btn-morning-pick').addEventListener('click', () => openStudio(key));
      return;
    }

    const wornSet = new Set(plan.wornSlots || []);
    const allWorn = entries.every(({ cat }) => wornSet.has(cat.id));

    const gridHtml = `
      <div class="kid-checklist-grid">
        ${entries.map(({ cat, item }) => {
          const worn = wornSet.has(cat.id);
          return `
            <button type="button" class="kid-piece-card${worn ? ' worn' : ''}" data-slot="${cat.id}">
              <div class="kid-piece-img">
                <img src="${item.image}" alt="${escapeHtml(item.name)}" style="object-fit:contain;padding:8px;" />
                <div class="kid-check-circle">${worn ? '✓' : ''}</div>
              </div>
              <div class="kid-piece-name">${escapeHtml(item.name)}</div>
              <div class="kid-piece-status">${worn ? '✨ 穿好啦！' : `点击打卡 · ${cat.label}`}</div>
            </button>
          `;
        }).join('')}
      </div>
      ${allWorn ? `
        <div class="celebration-card">
          <div style="font-size:32px;margin-bottom:4px;">🌟🎉🌟</div>
          <div style="font-size:18px;font-weight:800;">太棒啦，${escapeHtml(state.kidName)}全部穿好咯！</div>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:4px;">获得「穿衣小达人」星星一颗，今天也要开开心心！</div>
        </div>
      ` : ''}
      <div style="margin-top:14px;display:flex;justify-content:center;gap:10px;">
        <button id="btn-morning-edit" class="btn btn-secondary btn-sm" type="button">🔄 临时换一件</button>
      </div>
    `;

    container.innerHTML = gridHtml;
    container.querySelectorAll('.kid-piece-card').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const slot = btn.dataset.slot;
        const p = getPlan(key);
        if (!Array.isArray(p.wornSlots)) p.wornSlots = [];
        const idx = p.wornSlots.indexOf(slot);
        if (idx >= 0) {
          p.wornSlots.splice(idx, 1);
        } else {
          p.wornSlots.push(slot);
          const item = getItemById(p.slots[slot]);
          showToast(`✨ ${item ? item.name : '这件'}穿好啦！`);
        }

        const nowAll = getFilledSlotEntries(p).every(({ cat }) => p.wornSlots.includes(cat.id));
        if (nowAll && !p.starClaimed) {
          p.starClaimed = true;
          state.stars += 1;
          burstConfetti();
          showToast(`🌟 全部穿好！${state.kidName}获得 1 颗小星星！`);
        }
        await persist();
        renderHeader();
        renderMorning();
      });
    });

    document.getElementById('btn-morning-edit').addEventListener('click', () => openStudio(key));
  }

  function renderSettings() {
    document.getElementById('input-kid-name').value = state.kidName;
    const totalPlans = Object.values(state.plans).filter(isDayPlanned).length;
    const approxKB = Math.round(JSON.stringify(state).length / 1024);
    document.getElementById('storage-stats').textContent =
      `当前衣橱共 ${state.items.length} 件衣服 · 已记录 ${totalPlans} 天穿搭 · 本地占用约 ${approxKB} KB（全部保存在你的手机本地，不上传云端）`;
  }

  function renderAll() {
    renderHeader();
    if (ui.activeTab === 'planner') renderPlanner();
    if (ui.activeTab === 'wardrobe') renderWardrobe();
    if (ui.activeTab === 'morning') renderMorning();
    if (ui.activeTab === 'settings') renderSettings();
  }

  /* =========================================================
     Day Outfit Studio Modal
  ========================================================= */
  function openStudio(dateKey) {
    ui.studioDateKey = dateKey;
    getPlan(dateKey);
    renderStudio();
    document.getElementById('modal-studio').classList.add('open');
  }

  function closeStudio() {
    document.getElementById('modal-studio').classList.remove('open');
    renderAll();
  }

  function getUsedItemsInSameWeek(targetDateKey) {
    const d = parseDateKey(targetDateKey);
    const mon = getMonday(d, 0);
    const map = {}; // itemId -> weekday label
    for (let i = 0; i < 7; i++) {
      const cur = addDays(mon, i);
      const k = toDateKey(cur);
      if (k === targetDateKey) continue;
      const p = state.plans[k];
      if (!p || !p.slots) continue;
      Object.values(p.slots).forEach((itemId) => {
        if (itemId && !map[itemId]) map[itemId] = WEEKDAYS[i];
      });
    }
    return map;
  }

  function renderStudio() {
    const key = ui.studioDateKey;
    if (!key) return;
    const date = parseDateKey(key);
    const plan = getPlan(key);

    document.getElementById('studio-title').textContent = `${getWeekdayLabel(date)}穿搭搭配`;
    document.getElementById('studio-subtitle').textContent = `${formatMD(date)} · 点击下方衣服即可换装`;

    // Weather buttons
    const wWrap = document.getElementById('studio-weather-opts');
    wWrap.innerHTML = WEATHERS.map((w) =>
      `<button type="button" class="seg-btn${plan.weather === w.id ? ' active' : ''}" data-w="${w.id}">${w.emoji} ${w.label}</button>`
    ).join('');
    wWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', async () => {
        plan.weather = btn.dataset.w;
        await persist();
        renderStudio();
      });
    });

    // Temp comfort buttons
    const tWrap = document.getElementById('studio-temp-opts');
    tWrap.innerHTML = TEMPS.map((t) =>
      `<button type="button" class="seg-btn${plan.temp === t.id ? ' active' : ''}" data-t="${t.id}">${t.emoji} ${t.label}</button>`
    ).join('');
    tWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', async () => {
        plan.temp = btn.dataset.t;
        await persist();
        renderStudio();
      });
    });

    // 5 Slots Stage
    const slotsWrap = document.getElementById('studio-slots');
    slotsWrap.innerHTML = CATEGORIES.map((cat) => {
      const item = getItemById(plan.slots[cat.id]);
      const focused = ui.studioCategory === cat.id;
      return `
        <div class="slot-box${item ? ' filled' : ''}${focused ? ' focused' : ''}" data-slot="${cat.id}">
          ${item ? `<button type="button" class="slot-remove" data-remove="${cat.id}" aria-label="移除${cat.label}">×</button>` : ''}
          <div class="slot-img-wrap">
            ${item
              ? `<img src="${item.image}" alt="${escapeHtml(item.name)}" style="object-fit:contain;padding:2px;" />`
              : `<span style="font-size:24px;opacity:0.45;">${cat.emoji}</span>`
            }
          </div>
          <span class="slot-label">${item ? escapeHtml(item.name.slice(0, 5)) : cat.label}</span>
        </div>
      `;
    }).join('');

    slotsWrap.querySelectorAll('.slot-box').forEach((box) => {
      box.addEventListener('click', (e) => {
        if (e.target.closest('.slot-remove')) return;
        ui.studioCategory = box.dataset.slot;
        renderStudio();
      });
    });
    slotsWrap.querySelectorAll('.slot-remove').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        plan.slots[btn.dataset.remove] = '';
        await persist();
        renderStudio();
      });
    });

    // Like button
    const likeBtn = document.getElementById('btn-studio-like');
    likeBtn.textContent = plan.liked ? `❤️ ${state.kidName}超喜欢` : `🤍 ${state.kidName}喜欢这套`;
    likeBtn.className = plan.liked ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';

    // Category tabs
    const tabWrap = document.getElementById('studio-cat-tabs');
    tabWrap.innerHTML = CATEGORIES.map((cat) =>
      `<button type="button" class="chip${ui.studioCategory === cat.id ? ' active' : ''}" data-cat="${cat.id}">${cat.emoji} ${cat.label}</button>`
    ).join('');
    tabWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.studioCategory = btn.dataset.cat;
        renderStudio();
      });
    });

    // Picker Grid
    const tempObj = TEMPS.find((t) => t.id === plan.temp) || TEMPS[1];
    const usedMap = getUsedItemsInSameWeek(key);
    const candidates = state.items
      .filter((it) => it.category === ui.studioCategory)
      .sort((a, b) => {
        const aScore = (a.laundry ? 2 : 0) + (tempObj.prefer.includes(a.warmth) ? 0 : 1);
        const bScore = (b.laundry ? 2 : 0) + (tempObj.prefer.includes(b.warmth) ? 0 : 1);
        return aScore - bScore;
      });

    const picker = document.getElementById('studio-picker-grid');
    if (!candidates.length) {
      picker.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;padding:24px 10px;">
          <p>小衣橱里还没有这类衣服，去「小衣橱」拍几张吧！</p>
        </div>
      `;
      return;
    }

    picker.innerHTML = '';
    candidates.forEach((item) => {
      const selected = plan.slots[ui.studioCategory] === item.id;
      const isRec = !item.laundry && tempObj.prefer.includes(item.warmth);
      const usedDay = usedMap[item.id];
      const warmthObj = WARMTHS.find((w) => w.id === item.warmth) || WARMTHS[1];

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item${selected ? ' selected' : ''}${isRec && !selected ? ' recommended' : ''}${item.laundry ? ' laundry' : ''}`;
      btn.innerHTML = `
        ${usedDay ? `<span class="picker-used-tag">${usedDay}已选</span>` : ''}
        ${isRec ? `<span class="picker-rec-tag">适温</span>` : ''}
        <div class="picker-img">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" style="object-fit:contain;padding:4px;" />
        </div>
        <div class="picker-name">${escapeHtml(item.name)}</div>
        <div class="picker-hint">${item.laundry ? '🫧 清洗中' : warmthObj.label}</div>
      `;
      btn.addEventListener('click', async () => {
        plan.slots[ui.studioCategory] = selected ? '' : item.id;
        // Auto-advance to next empty major category for super fast Mom+Kid flow
        if (!selected && ui.studioCategory === 'top' && !plan.slots.bottom) {
          ui.studioCategory = 'bottom';
        } else if (!selected && ui.studioCategory === 'bottom' && !plan.slots.outer && plan.temp !== 'hot') {
          ui.studioCategory = 'outer';
        }
        await persist();
        renderStudio();
      });
      picker.appendChild(btn);
    });
  }

  /* =========================================================
     Add / Edit Clothing Item Modal
  ========================================================= */
  function openItemModalForQueue() {
    if (!ui.uploadQueue.length) {
      closeItemModal();
      return;
    }
    ui.editingItemId = null;
    const current = ui.uploadQueue[0];
    document.getElementById('item-modal-title').textContent = '新衣服入库';
    document.getElementById('item-preview-img').src = current.dataUrl;
    document.getElementById('input-item-name').value = '';
    document.getElementById('btn-delete-item').style.display = 'none';

    const queueInd = document.getElementById('upload-queue-indicator');
    if (ui.uploadQueue.length > 1) {
      queueInd.style.display = 'block';
      document.getElementById('upload-queue-text').textContent = `还剩 ${ui.uploadQueue.length} 张待确认`;
      document.getElementById('btn-save-item').textContent = '存入并继续下一张 →';
    } else {
      queueInd.style.display = 'none';
      document.getElementById('btn-save-item').textContent = '存入小衣橱';
    }

    renderItemChoiceButtons();
    document.getElementById('modal-item').classList.add('open');
  }

  function openEditItemModal(itemId) {
    const item = getItemById(itemId);
    if (!item) return;
    ui.editingItemId = itemId;
    ui.uploadQueue = [];
    ui.draftCat = item.category;
    ui.draftWarmth = item.warmth;

    document.getElementById('item-modal-title').textContent = '编辑衣服信息';
    document.getElementById('upload-queue-indicator').style.display = 'none';
    document.getElementById('item-preview-img').src = item.image;
    document.getElementById('input-item-name').value = item.name;
    document.getElementById('btn-delete-item').style.display = 'inline-flex';
    document.getElementById('btn-save-item').textContent = '保存修改';

    renderItemChoiceButtons();
    document.getElementById('modal-item').classList.add('open');
  }

  function closeItemModal() {
    ui.uploadQueue = [];
    ui.editingItemId = null;
    document.getElementById('modal-item').classList.remove('open');
  }

  function renderItemChoiceButtons() {
    const catWrap = document.getElementById('item-cat-choices');
    catWrap.innerHTML = CATEGORIES.map((c) =>
      `<button type="button" class="choice-pill${ui.draftCat === c.id ? ' active' : ''}" data-c="${c.id}">${c.emoji} ${c.label}</button>`
    ).join('');
    catWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.draftCat = btn.dataset.c;
        renderItemChoiceButtons();
      });
    });

    const wWrap = document.getElementById('item-warmth-choices');
    wWrap.innerHTML = WARMTHS.map((w) =>
      `<button type="button" class="choice-pill${ui.draftWarmth === w.id ? ' active' : ''}" data-w="${w.id}">${w.label} · ${w.hint}</button>`
    ).join('');
    wWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.draftWarmth = btn.dataset.w;
        renderItemChoiceButtons();
      });
    });
  }

  async function handleFileInput(files) {
    if (!files || !files.length) return;
    showToast(`正在处理 ${files.length} 张照片…`);
    const list = [];
    for (const f of Array.from(files)) {
      if (!f.type.startsWith('image/')) continue;
      try {
        const dataUrl = await compressImageFile(f);
        list.push({ dataUrl });
      } catch (e) { /* skip broken */ }
    }
    if (!list.length) {
      showToast('没有读取到有效图片');
      return;
    }
    ui.uploadQueue = list;
    ui.draftCat = ui.wardrobeCat !== 'all' ? ui.wardrobeCat : 'top';
    ui.draftWarmth = 'medium';
    openItemModalForQueue();
  }

  /* =========================================================
     Helpers
  ========================================================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================
     Event Binding
  ========================================================= */
  function bindEvents() {
    // Bottom navigation tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        ui.activeTab = tab;
        document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
        document.querySelectorAll('.view-panel').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
        renderAll();
      });
    });

    // Week navigation
    document.getElementById('btn-prev-week').addEventListener('click', () => { ui.weekOffset -= 1; renderPlanner(); });
    document.getElementById('btn-next-week').addEventListener('click', () => { ui.weekOffset += 1; renderPlanner(); });
    document.getElementById('btn-this-week').addEventListener('click', () => { ui.weekOffset = 0; renderPlanner(); });
    document.getElementById('btn-jump-next-week').addEventListener('click', () => { ui.weekOffset = 1; renderPlanner(); });

    // Auto-fill remaining days in current displayed week
    document.getElementById('btn-auto-fill-week').addEventListener('click', async () => {
      if (!state.items.length) {
        showToast('小衣橱还是空的，先去拍几件衣服吧！');
        return;
      }
      const mon = getMonday(today, ui.weekOffset);
      const usedThisWeek = new Set();
      let filled = 0;

      for (let i = 0; i < 7; i++) {
        const key = toDateKey(addDays(mon, i));
        const existing = state.plans[key];
        if (isDayPlanned(existing)) {
          Object.values(existing.slots).forEach((id) => id && usedThisWeek.add(id));
        }
      }
      for (let i = 0; i < 7; i++) {
        const key = toDateKey(addDays(mon, i));
        if (!isDayPlanned(state.plans[key])) {
          pickRandomOutfitForDay(key, usedThisWeek);
          Object.values(state.plans[key].slots).forEach((id) => id && usedThisWeek.add(id));
          filled++;
        }
      }
      await persist();
      renderPlanner();
      if (filled > 0) {
        burstConfetti();
        showToast(`✨ 已帮你排好 ${filled} 天穿搭，点击任意一天可和${state.kidName}微调！`);
      } else {
        showToast('这一周 7 天都已经排满啦！');
      }
    });

    // Copy previous week
    document.getElementById('btn-copy-prev-week').addEventListener('click', async () => {
      const prevMon = getMonday(today, ui.weekOffset - 1);
      const curMon = getMonday(today, ui.weekOffset);
      let copied = 0;
      for (let i = 0; i < 7; i++) {
        const prevPlan = state.plans[toDateKey(addDays(prevMon, i))];
        if (isDayPlanned(prevPlan)) {
          const curKey = toDateKey(addDays(curMon, i));
          state.plans[curKey] = {
            weather: prevPlan.weather,
            temp: prevPlan.temp,
            slots: { ...prevPlan.slots },
            liked: false,
            wornSlots: [],
            starClaimed: false
          };
          copied++;
        }
      }
      await persist();
      renderPlanner();
      showToast(copied ? `已复制上一周的 ${copied} 天穿搭！` : '上一周还没有穿搭记录哦');
    });

    // Studio modal controls
    document.getElementById('btn-close-studio').addEventListener('click', closeStudio);
    document.getElementById('modal-studio').addEventListener('click', (e) => {
      if (e.target.id === 'modal-studio') closeStudio();
    });
    document.getElementById('btn-studio-prev').addEventListener('click', () => {
      ui.studioDateKey = toDateKey(addDays(parseDateKey(ui.studioDateKey), -1));
      renderStudio();
    });
    document.getElementById('btn-studio-next').addEventListener('click', () => {
      ui.studioDateKey = toDateKey(addDays(parseDateKey(ui.studioDateKey), 1));
      renderStudio();
    });
    document.getElementById('btn-studio-random').addEventListener('click', async () => {
      pickRandomOutfitForDay(ui.studioDateKey);
      await persist();
      renderStudio();
      showToast('🎲 已按当天体感温度随机搭好一套！');
    });
    document.getElementById('btn-studio-like').addEventListener('click', async () => {
      const plan = getPlan(ui.studioDateKey);
      plan.liked = !plan.liked;
      if (plan.liked) burstConfetti();
      await persist();
      renderStudio();
    });
    document.getElementById('btn-studio-clear').addEventListener('click', async () => {
      const plan = getPlan(ui.studioDateKey);
      plan.slots = { top: '', bottom: '', outer: '', shoes: '', acc: '' };
      plan.liked = false;
      await persist();
      renderStudio();
    });

    // Camera & Gallery upload
    const cameraInput = document.getElementById('input-camera');
    const galleryInput = document.getElementById('input-gallery');
    document.getElementById('btn-open-camera').addEventListener('click', () => {
      cameraInput.value = '';
      cameraInput.click();
    });
    document.getElementById('btn-open-gallery').addEventListener('click', () => {
      galleryInput.value = '';
      galleryInput.click();
    });
    cameraInput.addEventListener('change', (e) => handleFileInput(e.target.files));
    galleryInput.addEventListener('change', (e) => handleFileInput(e.target.files));

    // Item Modal save / delete
    document.getElementById('btn-close-item').addEventListener('click', closeItemModal);
    document.getElementById('modal-item').addEventListener('click', (e) => {
      if (e.target.id === 'modal-item') closeItemModal();
    });
    document.getElementById('btn-save-item').addEventListener('click', async () => {
      const cat = CATEGORIES.find((c) => c.id === ui.draftCat) || CATEGORIES[0];
      const rawName = document.getElementById('input-item-name').value.trim();

      if (ui.editingItemId) {
        const item = getItemById(ui.editingItemId);
        if (item) {
          item.category = ui.draftCat;
          item.warmth = ui.draftWarmth;
          item.name = rawName || item.name;
        }
        await persist();
        closeItemModal();
        renderAll();
        showToast('已更新衣服信息');
        return;
      }

      if (ui.uploadQueue.length) {
        const current = ui.uploadQueue.shift();
        const sameCatCount = state.items.filter((i) => i.category === ui.draftCat).length + 1;
        state.items.unshift({
          id: 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name: rawName || `${cat.label} #${sameCatCount}`,
          category: ui.draftCat,
          warmth: ui.draftWarmth,
          laundry: false,
          isDemo: false,
          image: current.dataUrl
        });
        await persist();
        renderAll();
        if (ui.uploadQueue.length) {
          openItemModalForQueue();
        } else {
          closeItemModal();
          showToast('🎉 新衣服入库成功！');
        }
      }
    });

    document.getElementById('btn-delete-item').addEventListener('click', async () => {
      if (!ui.editingItemId) return;
      const id = ui.editingItemId;
      state.items = state.items.filter((it) => it.id !== id);
      Object.values(state.plans).forEach((p) => {
        if (!p.slots) return;
        Object.keys(p.slots).forEach((s) => { if (p.slots[s] === id) p.slots[s] = ''; });
      });
      await persist();
      closeItemModal();
      renderAll();
      showToast('已从衣橱移除');
    });

    // Morning tabs
    document.getElementById('btn-morning-today').addEventListener('click', () => { ui.morningOffset = 0; renderMorning(); });
    document.getElementById('btn-morning-tomorrow').addEventListener('click', () => { ui.morningOffset = 1; renderMorning(); });

    // Settings
    document.getElementById('btn-save-kid-name').addEventListener('click', async () => {
      const val = document.getElementById('input-kid-name').value.trim();
      state.kidName = val || '小宝';
      await persist();
      renderAll();
      showToast(`已改为「${state.kidName}的每日衣橱」`);
    });

    const clearDemoFn = async () => {
      const demoIds = new Set(state.items.filter((it) => it.isDemo).map((it) => it.id));
      state.items = state.items.filter((it) => !it.isDemo);
      Object.values(state.plans).forEach((p) => {
        if (!p.slots) return;
        Object.keys(p.slots).forEach((s) => { if (demoIds.has(p.slots[s])) p.slots[s] = ''; });
      });
      await persist();
      renderAll();
      showToast('已清空示例衣服，快去拍宝宝的真衣服吧！');
    };
    document.getElementById('btn-clear-demo').addEventListener('click', clearDemoFn);
    document.getElementById('btn-clear-demo-banner').addEventListener('click', clearDemoFn);

    document.getElementById('btn-restore-demo').addEventListener('click', async () => {
      const existingIds = new Set(state.items.map((it) => it.id));
      createDemoItems().forEach((demo) => {
        if (!existingIds.has(demo.id)) state.items.push(demo);
      });
      await persist();
      renderAll();
      showToast('已恢复示例衣橱');
    });

    document.getElementById('btn-export-backup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `小衣橱备份_${toDateKey(today)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出备份文件');
    });

    const importFileInput = document.getElementById('input-import-file');
    document.getElementById('btn-import-backup').addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });
    importFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed.items) || typeof parsed.plans !== 'object') {
          throw new Error('格式不正确');
        }
        state = { ...state, ...parsed };
        await persist();
        renderAll();
        showToast(`成功恢复 ${state.items.length} 件衣服！`);
      } catch (err) {
        showToast('备份文件格式不对，请检查后再试');
      }
    });
  }

  /* =========================================================
     Boot
  ========================================================= */
  async function boot() {
    await Storage.init();
    const saved = await Storage.load();
    if (saved && saved.seeded) {
      state = { ...state, ...saved };
    } else {
      seedInitialState();
      await persist();
    }

    bindEvents();
    renderAll();

    // Register Service Worker for offline PWA support
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  boot();
})();

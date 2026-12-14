const FAVORITES_KEY = 'kino_olami_favorites_v1';
const ADMIN_VIDEOS_KEY = 'kino_olami_admin_videos_v1';
const FALLBACK_POSTER = './assets/poster-fallback.svg';
const ITEMS_PER_PAGE = 8;

const GENRE_LABELS = {
  all: 'Barchasi',
  jangari: 'Jangari',
  komediya: 'Komediya',
  fantastika: 'Fantastika',
  drama: 'Drama',
  sarguzasht: 'Sarguzasht',
  multfilm: 'Multfilm',
  dahshat: 'Dahshat',
  ozbek: 'O‘zbek kinolari',
};

/**
 * Namuna katalogi: har bir film uchun izchil ma'lumotlar.
 * Rasmiy video havolalari faqat qonuniy manba ulanganda ko'rsatiladi.
 */
const SAMPLE_MOVIES = [
  {
    id: 'qizil-qumlar-karvoni',
    title: 'Qizil Qumlar Karvoni',
    year: 2025,
    genres: ['sarguzasht', 'ozbek', 'drama'],
    rating: 8.9,
    duration: '2 s 18 daq',
    director: 'Temur Qosimov',
    cast: 'Javohir Zokirov, Dilnoza Kubayeva, Ulug‘bek Qodirov',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: '/src/assets/images/poster_samarkand_ufqi_1797243839702.jpg',
    backdrop: '/src/assets/images/hero_kino_olami_1797243838529.jpg',
    description:
      'Qadimiy Ipak yo‘li chorrahasida yo‘qolgan qo‘lyozmani izlab yo‘lga chiqqan yosh tarixchi va karvonboshining xavf-xatar, sadoqat va kutilmagan kashfiyotlarga boy sayohati.',
    videoUrl: '',
  },
  {
    id: 'tun-soqchisi',
    title: 'Tun Soqchisi',
    year: 2025,
    genres: ['jangari', 'drama'],
    rating: 8.7,
    duration: '1 s 56 daq',
    director: 'Azizbek Mahmudov',
    cast: 'Bobur Yo‘ldoshev, Alisher Uzoqov, Rayhon Ulasenova',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: '/src/assets/images/poster_tun_soqchisi_1797243839225.jpg',
    backdrop: '',
    description:
      'Yomg‘irli shahar tunlarida adolat izlayotgan sobiq tergovchi bir kechada butun tizimni o‘zgartirib yuborishi mumkin bo‘lgan sirli ishga duch keladi.',
    videoUrl: '',
  },
  {
    id: 'yulduzlar-izidan',
    title: 'Yulduzlar Izidan',
    year: 2024,
    genres: ['fantastika', 'sarguzasht'],
    rating: 8.8,
    duration: '2 s 24 daq',
    director: 'Sardorbek Aliqulov',
    cast: 'Farrux Soipov, Yulduz Rajabova, Akbarxo‘ja Rasulov',
    country: 'Xalqaro hamkorlik',
    language: 'O‘zbekcha subtitr / Dublyaj',
    poster: '/src/assets/images/poster_yulduzlar_izidan_1797243840848.jpg',
    backdrop: '',
    description:
      'Quyosh tizimi chetidagi noma’lum signalni o‘rganish uchun yuborilgan ekspeditsiya insoniyat tarixidagi eng muhim savolga javob topishga yaqinlashadi.',
    videoUrl: '',
  },
  {
    id: 'olov-va-muz-choqqisi',
    title: 'Olov va Muz Cho‘qqisi',
    year: 2024,
    genres: ['sarguzasht', 'jangari'],
    rating: 8.5,
    duration: '2 s 04 daq',
    director: 'Kamoliddin Nurmatov',
    cast: 'Adiz Rajabov, Nigina Anorboyeva, Behzod Muhammadkarimov',
    country: 'O‘zbekiston · Shveysariya',
    language: 'O‘zbekcha',
    poster: '/src/assets/images/poster_olov_va_muz_1797243839967.jpg',
    backdrop: '',
    description:
      'Qor bo‘roni ostida qolgan alpinistlar guruhi nafaqat tabiatning shafqatsiz sinovi, balki o‘z qo‘rquvlari bilan ham yuzma-yuz keladi.',
    videoUrl: '',
  },
  {
    id: 'qora-qush-siri',
    title: 'Qora Qush Siri',
    year: 2025,
    genres: ['dahshat', 'drama'],
    rating: 8.1,
    duration: '1 s 48 daq',
    director: 'Mirzaali Tursunov',
    cast: 'Shahzoda Matchanova, Rustam Karimov, Lola Eltoyeva',
    country: 'Xalqaro',
    language: 'O‘zbekcha dublyaj',
    poster: '/src/assets/images/poster_qora_qush_1797243840808.jpg',
    backdrop: '',
    description:
      'Tog‘ etagidagi kimsasiz o‘rmon qishlog‘iga ko‘chib o‘tgan me’mor tungi fonus nuri ostida yarim asrlik sirni ochishga majbur bo‘ladi.',
    videoUrl: '',
  },
  {
    id: 'chiroq-kulgisi',
    title: 'Chiroq Kulgisi',
    year: 2024,
    genres: ['komediya', 'ozbek'],
    rating: 8.3,
    duration: '1 s 38 daq',
    director: 'Jahongir Poziljonov',
    cast: 'Muhammad Iso Abdulxairov, Zarina Nizomiddinova, Shohrux Hamdamov',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/chiroq_kulgisi.svg',
    backdrop: '',
    description:
      'Mahalla choyxonasini zamonaviy san’at markaziga aylantirmoqchi bo‘lgan uch do‘stning kulgili va samimiy sarguzashtlari.',
    videoUrl: '',
  },
  {
    id: 'oltin-vodiy-nidosi',
    title: 'Oltin Vodiy Nidosi',
    year: 2023,
    genres: ['drama', 'ozbek'],
    rating: 8.6,
    duration: '2 s 09 daq',
    director: 'Hilol Nasimov',
    cast: 'Matyoqub Matchonov, Ra’no Shodiyeva, Mehriddin Rahmatov',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/oltin_vodiy.svg',
    backdrop: '',
    description:
      'Farg‘ona vodiysidagi qadimiy kulolchilik sulolasi merosini saqlab qolish uchun kurashayotgan ota va o‘g‘il o‘rtasidagi ta’sirli hikoya.',
    videoUrl: '',
  },
  {
    id: 'kosmik-pochtachi',
    title: 'Kosmik Pochtachi',
    year: 2025,
    genres: ['multfilm', 'fantastika', 'sarguzasht'],
    rating: 8.4,
    duration: '1 s 32 daq',
    director: 'Dostonbek Xudoyberdiyev',
    cast: 'Ovoz berganlar: Sanjar Sa’dullayev, Shirin Ismoilova',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/kosmik_pochtachi.svg',
    backdrop: '',
    description:
      'Orbitadagi stansiyalarga xat tashuvchi kichik robot maktublar orasidan yo‘qolgan sayyora xaritasini topib oladi.',
    videoUrl: '',
  },
  {
    id: 'toshkent-yomgiri',
    title: 'Toshkent Yomg‘iri',
    year: 2022,
    genres: ['drama', 'ozbek'],
    rating: 8.2,
    duration: '1 s 52 daq',
    director: 'Ayub Shahobiddinov',
    cast: 'Diyorbek Mahkamov, Asal Shodiyeva, Erkin Komilov',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/toshkent_yomgiri.svg',
    backdrop: '',
    description:
      'Kuzgi yomg‘ir ostida tasodifan uchrashib qolgan ikki musiqachi shahar shovqini ichida o‘z ovozini va orzularini qayta kashf etadi.',
    videoUrl: '',
  },
  {
    id: 'sirli-orol-kundaligi',
    title: 'Sirli Orol Kundaligi',
    year: 2023,
    genres: ['sarguzasht', 'fantastika'],
    rating: 7.9,
    duration: '1 s 59 daq',
    director: 'Nurali Ismoilov',
    cast: 'Suhrob Hasanov, Madina Mumtoz, Rustam Sa’dullayev',
    country: 'Xalqaro',
    language: 'O‘zbekcha dublyaj',
    poster: './assets/posters/sirli_orol.svg',
    backdrop: '',
    description:
      'Xaritada ko‘rsatilmagan orolga tushib qolgan dengizchilar vaqt oqimi boshqacha kechadigan qadimiy sivilizatsiya izlariga duch kelishadi.',
    videoUrl: '',
  },
  {
    id: 'soya-izida',
    title: 'Soya Izida',
    year: 2024,
    genres: ['jangari'],
    rating: 8.0,
    duration: '1 s 50 daq',
    director: 'Rustam Sagdiyev',
    cast: 'Ulug‘bek Qodirov, Jamshid Zokirov, Sevara Soliyeva',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/soya_izida.svg',
    backdrop: '',
    description:
      'Maxfiy arxivdan yo‘qolgan ma’lumotlarni qaytarish topshirig‘ini olgan mutaxassis 48 soat ichida haqiqiy fitnani fosh etishi kerak.',
    videoUrl: '',
  },
  {
    id: 'quyosh-farzandi',
    title: 'Quyosh Farzandi',
    year: 2021,
    genres: ['multfilm', 'ozbek'],
    rating: 8.5,
    duration: '1 s 28 daq',
    director: 'Nozim To‘laxo‘jayev',
    cast: 'Ovoz berganlar: Tesha Mo‘minov, Dildora Rustamova',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/quyosh_farzandi.svg',
    backdrop: '',
    description:
      'Xalq ertaklaridan ilhomlangan ushbu animatsion film jasur bolakayning abadiy bahorni qaytarish yo‘lidagi sehrli sayohatidan so‘zlaydi.',
    videoUrl: '',
  },
  {
    id: 'shamol-qoshiqlari',
    title: 'Shamol Qo‘shiqlari',
    year: 2023,
    genres: ['komediya', 'sarguzasht', 'ozbek'],
    rating: 7.8,
    duration: '1 s 44 daq',
    director: 'Zulfiqor Musoqov',
    cast: 'Hoshim Arslonov, Tolib Mo‘minov, Feruza Normatova',
    country: 'O‘zbekiston',
    language: 'O‘zbekcha',
    poster: './assets/posters/shamol_qoshiqlari.svg',
    backdrop: '',
    description:
      'Cho‘l bag‘ridagi kichik bekatda adashib qolgan sayohatchilar guruhi bir-biriga yordam berib, hayotdagi eng muhim qadriyatlarni anglab yetadi.',
    videoUrl: '',
  },
  {
    id: 'tungi-bekat-4',
    title: 'Tungi Bekat 4',
    year: 2020,
    genres: ['dahshat'],
    rating: 7.6,
    duration: '1 s 41 daq',
    director: 'Anvar Safarov',
    cast: 'Shoxrux Nasimov, Kamola Oripova',
    country: 'Xalqaro',
    language: 'O‘zbekcha subtitr',
    poster: '/src/assets/images/poster_qora_qush_1797243840808.jpg',
    backdrop: '',
    description:
      'Tungi so‘nggi poyezdga kechikib qolgan yo‘lovchi bo‘sh bekatdagi eski e’lonlar taxtasida o‘z ismi yozilgan xabarni ko‘rib qoladi.',
    videoUrl: '',
  },
];

const INFO_PAGES = {
  about: {
    title: 'KINO OLAMI haqida',
    paragraphs: [
      'KINO OLAMI — zamonaviy o‘zbek va jahon kinematografiyasining saralangan katalogini taqdim etuvchi tezkor va minimalist platforma.',
      'Platforma foydalanuvchilarga janr, chiqarilgan yil va reyting bo‘yicha qulay izlash, shaxsiy sevimlilar ro‘yxatini shakllantirish hamda filmlar haqida to‘liq ma’lumot olish imkonini beradi.',
      'Loyiha mualliflik huquqlarini hurmat qiladi: faqat rasmiy ruxsat etilgan yoki ochiq litsenziyaga ega video oqimlar pleyer orqali namoyish etiladi.',
    ],
  },
  contact: {
    title: 'Aloqa va hamkorlik',
    paragraphs: [
      'Rasmiy video huquqlarini ulash, katalog ma’lumotlarini yangilash yoki texnik takliflar uchun tahririyat bilan bog‘lanishingiz mumkin.',
      'Elektron pochta: info@kinoolami.uz',
      'Ish vaqti: Dushanba – Juma, 09:00 – 18:00 (Toshkent vaqti bilan).',
    ],
  },
  privacy: {
    title: 'Maxfiylik siyosati',
    paragraphs: [
      'KINO OLAMI foydalanuvchilarning shaxsiy ma’lumotlarini uchinchi tomonlarga sotmaydi va ruxsatsiz to‘plamaydi.',
      'Sizning "Sevimlilar" ro‘yxatingiz va administrator tomonidan kiritilgan vaqtinchalik video havolalari faqat brauzeringizning mahalliy xotirasida (localStorage) saqlanadi.',
      'Istalgan vaqtda brauzer xotirasini tozalash orqali saqlangan barcha mahalliy ma’lumotlarni o‘chirib tashlashingiz mumkin.',
    ],
  },
};

const state = {
  movies: [],
  favorites: new Set(),
  adminVideos: {},
  genre: 'all',
  year: 'all',
  sort: 'rating-desc',
  search: '',
  onlyFavorites: false,
  onlyNew: false,
  visibleCount: ITEMS_PER_PAGE,
  activeMovieId: null,
  lastFocusedElement: null,
};

const elements = {
  headerSearchToggle: document.getElementById('header-search-toggle'),
  headerSearchPanel: document.getElementById('header-search-panel'),
  headerSearchInput: document.getElementById('header-search-input'),
  headerSearchClear: document.getElementById('header-search-clear'),
  headerSearchClose: document.getElementById('header-search-close'),
  mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
  mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
  navLinks: Array.from(document.querySelectorAll('[data-nav]')),
  resetBrandLinks: Array.from(document.querySelectorAll('[data-nav-reset]')),
  navFavCount: document.getElementById('nav-fav-count'),
  mobileFavCount: document.getElementById('mobile-fav-count'),

  heroWatchBtn: document.getElementById('hero-watch-btn'),
  heroDetailBtn: document.getElementById('hero-detail-btn'),
  heroFavBtn: document.getElementById('hero-fav-btn'),

  catalogHeading: document.getElementById('catalog-heading'),
  catalogSummary: document.getElementById('catalog-summary'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  genreTabs: Array.from(document.querySelectorAll('.genre-tab')),
  catalogSearchInput: document.getElementById('catalog-search-input'),
  yearFilter: document.getElementById('year-filter'),
  sortSelect: document.getElementById('sort-select'),

  catalogError: document.getElementById('catalog-error'),
  retryLoadBtn: document.getElementById('retry-load-btn'),
  catalogLoading: document.getElementById('catalog-loading'),
  movieGrid: document.getElementById('movie-grid'),
  emptyState: document.getElementById('empty-state'),
  emptyTitle: document.getElementById('empty-title'),
  emptyDescription: document.getElementById('empty-description'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  paginationBar: document.getElementById('pagination-bar'),
  loadMoreBtn: document.getElementById('load-more-btn'),

  detailModal: document.getElementById('detail-modal'),
  detailPoster: document.getElementById('detail-poster'),
  detailMeta: document.getElementById('detail-meta'),
  detailTitle: document.getElementById('detail-title'),
  detailSynopsis: document.getElementById('detail-synopsis'),
  detailDirector: document.getElementById('detail-director'),
  detailCast: document.getElementById('detail-cast'),
  detailCountry: document.getElementById('detail-country'),
  detailLanguage: document.getElementById('detail-language'),
  detailWatchBtn: document.getElementById('detail-watch-btn'),
  detailFavBtn: document.getElementById('detail-fav-btn'),
  detailFavLabel: document.getElementById('detail-fav-label'),

  watchModal: document.getElementById('watch-modal'),
  watchTitle: document.getElementById('watch-title'),
  watchSubtitle: document.getElementById('watch-subtitle'),
  cinemaPlayer: document.getElementById('cinema-player'),
  playerUnavailable: document.getElementById('player-unavailable'),
  adminVideoForm: document.getElementById('admin-video-form'),
  adminVideoUrl: document.getElementById('admin-video-url'),
  adminVideoClear: document.getElementById('admin-video-clear'),
  adminVideoFeedback: document.getElementById('admin-video-feedback'),

  infoModal: document.getElementById('info-modal'),
  infoModalTitle: document.getElementById('info-modal-title'),
  infoModalBody: document.getElementById('info-modal-body'),
};

function loadStoredFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
  } catch {
    // Mahalliy xotira cheklanganda jim o'tkaziladi
  }
}

function loadAdminVideos() {
  try {
    const raw = localStorage.getItem(ADMIN_VIDEOS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveAdminVideos() {
  try {
    localStorage.setItem(ADMIN_VIDEOS_KEY, JSON.stringify(state.adminVideos));
  } catch {
    // Mahalliy xotira cheklanganda jim o'tkaziladi
  }
}

function isSafeVideoUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('./') || trimmed.startsWith('/')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function getMovieVideoUrl(movie) {
  const adminUrl = state.adminVideos[movie.id];
  if (isSafeVideoUrl(adminUrl)) return adminUrl;
  if (isSafeVideoUrl(movie.videoUrl)) return movie.videoUrl;
  return '';
}

function formatGenreList(genres) {
  return genres.map((g) => GENRE_LABELS[g] || g).join(' · ');
}

/**
 * Ixtiyoriy server proxy (/api/movies) orqali TMDB yoki tashqi katalogni ulash.
 * API kalitlari hech qachon frontendda saqlanmaydi; proxy bo'lmasa namunaviy katalog ishlaydi.
 */
async function fetchOptionalRemoteCatalog() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    const response = await fetch('/api/movies', {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    clearTimeout(timer);

    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || !contentType.includes('application/json')) {
      return null;
    }
    const payload = await response.json();
    if (Array.isArray(payload) && payload.length > 0) {
      return payload;
    }
    return null;
  } catch {
    return null;
  }
}

async function initCatalog() {
  elements.catalogError.hidden = true;
  elements.catalogLoading.hidden = false;
  elements.movieGrid.hidden = true;
  elements.emptyState.hidden = true;

  try {
    const remoteMovies = await fetchOptionalRemoteCatalog();
    state.movies = remoteMovies || SAMPLE_MOVIES;
    elements.catalogLoading.hidden = true;
    elements.movieGrid.hidden = false;
    updateFavCounts();
    syncHeroFavoriteButton();
    renderCatalog();
  } catch {
    elements.catalogLoading.hidden = true;
    elements.catalogError.hidden = false;
  }
}

function getFilteredMovies() {
  const query = state.search.trim().toLowerCase();

  const filtered = state.movies.filter((movie) => {
    if (state.onlyFavorites && !state.favorites.has(movie.id)) {
      return false;
    }

    if (state.onlyNew && movie.year < 2024) {
      return false;
    }

    if (state.genre !== 'all' && !movie.genres.includes(state.genre)) {
      return false;
    }

    if (state.year === 'older') {
      if (movie.year > 2021) return false;
    } else if (state.year !== 'all') {
      if (String(movie.year) !== state.year) return false;
    }

    if (query) {
      const haystack = [
        movie.title,
        movie.director,
        movie.description,
        formatGenreList(movie.genres),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    if (state.sort === 'title-asc') {
      return a.title.localeCompare(b.title, 'uz');
    }
    if (state.sort === 'year-desc') {
      return b.year - a.year || b.rating - a.rating;
    }
    return b.rating - a.rating || b.year - a.year;
  });

  return filtered;
}

function createBookmarkSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z');
  svg.appendChild(path);
  return svg;
}

function createPlaySvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');

  const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  polygon.setAttribute('points', '6 4 20 12 6 20 6 4');
  svg.appendChild(polygon);
  return svg;
}

function buildMovieCard(movie) {
  const isSaved = state.favorites.has(movie.id);

  const article = document.createElement('article');
  article.className = 'movie-card';

  const posterBox = document.createElement('div');
  posterBox.className = 'card-poster-box';

  const posterTrigger = document.createElement('button');
  posterTrigger.type = 'button';
  posterTrigger.className = 'card-poster-trigger';
  posterTrigger.setAttribute('aria-label', `${movie.title} haqida batafsil ma’lumot`);
  posterTrigger.addEventListener('click', () => openDetailModal(movie.id));

  const img = document.createElement('img');
  img.className = 'card-poster-img';
  img.src = movie.poster || FALLBACK_POSTER;
  img.alt = `${movie.title} posteri`;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.setAttribute('referrerpolicy', 'no-referrer');
  img.addEventListener('error', () => {
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = 'true';
      img.src = FALLBACK_POSTER;
    }
  });

  posterTrigger.appendChild(img);

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = `card-fav-btn${isSaved ? ' is-saved' : ''}`;
  favBtn.setAttribute(
    'aria-label',
    isSaved ? `${movie.title}ni sevimlilardan o‘chirish` : `${movie.title}ni sevimlilarga qo‘shish`
  );
  favBtn.setAttribute('aria-pressed', String(isSaved));
  favBtn.appendChild(createBookmarkSvg());
  favBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleFavorite(movie.id);
  });

  posterBox.append(posterTrigger, favBtn);

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = movie.title;

  const meta = document.createElement('p');
  meta.className = 'card-meta';

  const ratingSpan = document.createElement('span');
  ratingSpan.className = 'card-rating';
  ratingSpan.textContent = `★ ${movie.rating.toFixed(1)}`;

  const dot1 = document.createElement('span');
  dot1.setAttribute('aria-hidden', 'true');
  dot1.textContent = '·';

  const yearSpan = document.createElement('span');
  yearSpan.textContent = String(movie.year);

  meta.append(ratingSpan, dot1, yearSpan);

  if (movie.duration) {
    const dot2 = document.createElement('span');
    dot2.setAttribute('aria-hidden', 'true');
    dot2.textContent = '·';

    const durSpan = document.createElement('span');
    durSpan.textContent = movie.duration;
    meta.append(dot2, durSpan);
  }

  const genreLine = document.createElement('p');
  genreLine.className = 'card-genre-line';
  genreLine.textContent = formatGenreList(movie.genres);

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const watchBtn = document.createElement('button');
  watchBtn.type = 'button';
  watchBtn.className = 'card-btn card-btn-watch';
  watchBtn.appendChild(createPlaySvg());
  const watchText = document.createElement('span');
  watchText.textContent = 'Tomosha qilish';
  watchBtn.appendChild(watchText);
  watchBtn.addEventListener('click', () => openWatchModal(movie.id));

  const detailBtn = document.createElement('button');
  detailBtn.type = 'button';
  detailBtn.className = 'card-btn card-btn-detail';
  detailBtn.textContent = 'Batafsil';
  detailBtn.addEventListener('click', () => openDetailModal(movie.id));

  actions.append(watchBtn, detailBtn);
  body.append(title, meta, genreLine, actions);
  article.append(posterBox, body);
  return article;
}

function hasActiveFilters() {
  return (
    state.genre !== 'all' ||
    state.year !== 'all' ||
    state.search.trim() !== '' ||
    state.onlyFavorites ||
    state.onlyNew
  );
}

function renderCatalog() {
  const filtered = getFilteredMovies();
  const visible = filtered.slice(0, state.visibleCount);

  if (state.onlyFavorites) {
    elements.catalogHeading.textContent = 'Sevimli kinolar';
  } else if (state.onlyNew) {
    elements.catalogHeading.textContent = 'Yangi kinolar (2024–2025)';
  } else {
    elements.catalogHeading.textContent = 'Kino katalogi';
  }

  elements.catalogSummary.textContent = `${filtered.length} ta film`;
  elements.resetFiltersBtn.hidden = !hasActiveFilters();

  elements.movieGrid.replaceChildren();

  if (filtered.length === 0) {
    elements.movieGrid.hidden = true;
    elements.emptyState.hidden = false;
    elements.paginationBar.hidden = true;

    if (state.onlyFavorites && state.favorites.size === 0) {
      elements.emptyTitle.textContent = 'Sevimlilar ro‘yxatingiz hozircha bo‘sh';
      elements.emptyDescription.textContent =
        'Yoqtirgan kinolaringizdagi saqlash belgisini bosing, ular shu yerda jamlanadi.';
    } else {
      elements.emptyTitle.textContent = 'So‘rovingiz bo‘yicha kino topilmadi';
      elements.emptyDescription.textContent =
        'Boshqa kalit so‘z kiriting yoki tanlangan janr va yil filtrlarini bekor qiling.';
    }
    return;
  }

  elements.movieGrid.hidden = false;
  elements.emptyState.hidden = true;

  const fragment = document.createDocumentFragment();
  visible.forEach((movie) => {
    fragment.appendChild(buildMovieCard(movie));
  });
  elements.movieGrid.appendChild(fragment);

  const remaining = filtered.length - visible.length;
  if (remaining > 0) {
    elements.paginationBar.hidden = false;
    elements.loadMoreBtn.textContent = `Yana ko‘rsatish (${remaining} ta)`;
  } else {
    elements.paginationBar.hidden = true;
  }
}

function updateFavCounts() {
  const count = String(state.favorites.size);
  elements.navFavCount.textContent = count;
  elements.mobileFavCount.textContent = count;
}

function syncHeroFavoriteButton() {
  const featured = state.movies[0];
  if (!featured) return;
  const saved = state.favorites.has(featured.id);
  elements.heroFavBtn.classList.toggle('is-saved', saved);
  elements.heroFavBtn.setAttribute('aria-pressed', String(saved));
  elements.heroFavBtn.setAttribute(
    'aria-label',
    saved ? 'Sevimlilardan o‘chirish' : 'Sevimlilarga qo‘shish'
  );
}

function toggleFavorite(movieId) {
  if (state.favorites.has(movieId)) {
    state.favorites.delete(movieId);
  } else {
    state.favorites.add(movieId);
  }
  saveFavorites();
  updateFavCounts();
  syncHeroFavoriteButton();
  renderCatalog();

  if (state.activeMovieId === movieId && !elements.detailModal.hidden) {
    syncDetailFavButton(movieId);
  }
}

function syncDetailFavButton(movieId) {
  const saved = state.favorites.has(movieId);
  elements.detailFavLabel.textContent = saved ? 'Sevimlilardan o‘chirish' : 'Sevimlilarga qo‘shish';
  elements.detailFavBtn.setAttribute('aria-pressed', String(saved));
}

function openModal(modalElement) {
  state.lastFocusedElement = document.activeElement;
  modalElement.hidden = false;
  document.body.classList.add('modal-open');
  const closeBtn = modalElement.querySelector('[data-close-modal]');
  if (closeBtn instanceof HTMLElement) {
    closeBtn.focus();
  }
}

function closeModal(modalElement) {
  if (modalElement.hidden) return;
  modalElement.hidden = true;

  if (modalElement === elements.watchModal) {
    elements.cinemaPlayer.pause();
    elements.cinemaPlayer.removeAttribute('src');
    elements.cinemaPlayer.load();
  }

  const anyOpen =
    !elements.detailModal.hidden || !elements.watchModal.hidden || !elements.infoModal.hidden;
  if (!anyOpen) {
    document.body.classList.remove('modal-open');
    if (state.lastFocusedElement instanceof HTMLElement) {
      state.lastFocusedElement.focus();
    }
  }
}

function openDetailModal(movieId) {
  const movie = state.movies.find((m) => m.id === movieId);
  if (!movie) return;

  state.activeMovieId = movie.id;
  elements.detailPoster.src = movie.poster || FALLBACK_POSTER;
  elements.detailPoster.alt = `${movie.title} posteri`;
  elements.detailPoster.onerror = () => {
    elements.detailPoster.src = FALLBACK_POSTER;
  };

  elements.detailMeta.replaceChildren();
  const metaParts = [
    String(movie.year),
    formatGenreList(movie.genres),
    `★ ${movie.rating.toFixed(1)}`,
    movie.duration,
  ].filter(Boolean);

  metaParts.forEach((part, index) => {
    if (index > 0) {
      const sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      elements.detailMeta.appendChild(sep);
    }
    const span = document.createElement('span');
    span.textContent = part;
    elements.detailMeta.appendChild(span);
  });

  elements.detailTitle.textContent = movie.title;
  elements.detailSynopsis.textContent = movie.description;
  elements.detailDirector.textContent = movie.director;
  elements.detailCast.textContent = movie.cast;
  elements.detailCountry.textContent = movie.country;
  elements.detailLanguage.textContent = movie.language;

  syncDetailFavButton(movie.id);
  openModal(elements.detailModal);
}

function renderPlayerStage(movie) {
  const videoSrc = getMovieVideoUrl(movie);
  elements.adminVideoUrl.value = state.adminVideos[movie.id] || '';
  elements.adminVideoFeedback.textContent = '';

  if (!videoSrc) {
    elements.cinemaPlayer.hidden = true;
    elements.cinemaPlayer.removeAttribute('src');
    elements.playerUnavailable.hidden = false;
    return;
  }

  elements.playerUnavailable.hidden = true;
  elements.cinemaPlayer.hidden = false;
  elements.cinemaPlayer.src = videoSrc;
  elements.cinemaPlayer.load();
}

function openWatchModal(movieId) {
  const movie = state.movies.find((m) => m.id === movieId);
  if (!movie) return;

  if (!elements.detailModal.hidden) {
    elements.detailModal.hidden = true;
  }

  state.activeMovieId = movie.id;
  elements.watchTitle.textContent = movie.title;
  elements.watchSubtitle.textContent = `${movie.year} · ${formatGenreList(movie.genres)}`;
  renderPlayerStage(movie);
  openModal(elements.watchModal);
}

function openInfoModal(pageKey) {
  const page = INFO_PAGES[pageKey];
  if (!page) return;
  elements.infoModalTitle.textContent = page.title;
  elements.infoModalBody.replaceChildren();
  page.paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    elements.infoModalBody.appendChild(p);
  });
  openModal(elements.infoModal);
}

function setActiveNav(key) {
  elements.navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === key);
  });
}

function setGenre(genre) {
  state.genre = genre;
  state.visibleCount = ITEMS_PER_PAGE;
  elements.genreTabs.forEach((tab) => {
    const active = tab.dataset.genre === genre;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderCatalog();
}

function syncSearchInputs(value) {
  state.search = value;
  state.visibleCount = ITEMS_PER_PAGE;
  if (elements.headerSearchInput.value !== value) {
    elements.headerSearchInput.value = value;
  }
  if (elements.catalogSearchInput.value !== value) {
    elements.catalogSearchInput.value = value;
  }
  elements.headerSearchClear.hidden = value.trim() === '';
  renderCatalog();
}

function resetAllFilters() {
  state.onlyFavorites = false;
  state.onlyNew = false;
  state.year = 'all';
  state.sort = 'rating-desc';
  elements.yearFilter.value = 'all';
  elements.sortSelect.value = 'rating-desc';
  syncSearchInputs('');
  setGenre('all');
  setActiveNav('movies');
}

function toggleHeaderSearch(forceOpen) {
  const willOpen =
    typeof forceOpen === 'boolean' ? forceOpen : elements.headerSearchPanel.hidden;
  elements.headerSearchPanel.hidden = !willOpen;
  elements.headerSearchToggle.setAttribute('aria-expanded', String(willOpen));
  if (willOpen) {
    elements.headerSearchInput.focus();
  }
}

function toggleMobileMenu(forceOpen) {
  const willOpen =
    typeof forceOpen === 'boolean' ? forceOpen : elements.mobileNavDrawer.hidden;
  elements.mobileNavDrawer.hidden = !willOpen;
  elements.mobileMenuToggle.setAttribute('aria-expanded', String(willOpen));
}

function bindEvents() {
  elements.headerSearchToggle.addEventListener('click', () => toggleHeaderSearch());
  elements.headerSearchClose.addEventListener('click', () => toggleHeaderSearch(false));
  elements.headerSearchClear.addEventListener('click', () => {
    syncSearchInputs('');
    elements.headerSearchInput.focus();
  });

  elements.headerSearchInput.addEventListener('input', (e) => {
    syncSearchInputs(e.target.value);
  });

  elements.catalogSearchInput.addEventListener('input', (e) => {
    syncSearchInputs(e.target.value);
  });

  elements.mobileMenuToggle.addEventListener('click', () => toggleMobileMenu());

  elements.navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.dataset.nav;
      toggleMobileMenu(false);

      if (target === 'home') {
        state.onlyFavorites = false;
        state.onlyNew = false;
        setActiveNav('home');
        renderCatalog();
      } else if (target === 'movies') {
        state.onlyFavorites = false;
        state.onlyNew = false;
        setActiveNav('movies');
        renderCatalog();
      } else if (target === 'genres') {
        state.onlyFavorites = false;
        state.onlyNew = false;
        setActiveNav('genres');
        renderCatalog();
      } else if (target === 'new') {
        state.onlyFavorites = false;
        state.onlyNew = true;
        state.visibleCount = ITEMS_PER_PAGE;
        setActiveNav('new');
        renderCatalog();
      } else if (target === 'favorites') {
        state.onlyFavorites = true;
        state.onlyNew = false;
        state.visibleCount = ITEMS_PER_PAGE;
        setActiveNav('favorites');
        renderCatalog();
      }
    });
  });

  elements.resetBrandLinks.forEach((link) => {
    link.addEventListener('click', () => {
      resetAllFilters();
      setActiveNav('home');
    });
  });

  elements.genreTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.onlyFavorites = false;
      state.onlyNew = false;
      setActiveNav('genres');
      setGenre(tab.dataset.genre || 'all');
    });
  });

  elements.yearFilter.addEventListener('change', (e) => {
    state.year = e.target.value;
    state.visibleCount = ITEMS_PER_PAGE;
    renderCatalog();
  });

  elements.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  elements.resetFiltersBtn.addEventListener('click', resetAllFilters);
  elements.emptyResetBtn.addEventListener('click', resetAllFilters);
  elements.retryLoadBtn.addEventListener('click', initCatalog);

  elements.loadMoreBtn.addEventListener('click', () => {
    state.visibleCount += ITEMS_PER_PAGE;
    renderCatalog();
  });

  elements.heroWatchBtn.addEventListener('click', () => {
    if (state.movies[0]) openWatchModal(state.movies[0].id);
  });

  elements.heroDetailBtn.addEventListener('click', () => {
    if (state.movies[0]) openDetailModal(state.movies[0].id);
  });

  elements.heroFavBtn.addEventListener('click', () => {
    if (state.movies[0]) toggleFavorite(state.movies[0].id);
  });

  elements.detailWatchBtn.addEventListener('click', () => {
    if (state.activeMovieId) openWatchModal(state.activeMovieId);
  });

  elements.detailFavBtn.addEventListener('click', () => {
    if (state.activeMovieId) toggleFavorite(state.activeMovieId);
  });

  elements.cinemaPlayer.addEventListener('error', () => {
    elements.cinemaPlayer.hidden = true;
    elements.playerUnavailable.hidden = false;
  });

  elements.adminVideoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.activeMovieId) return;
    const movie = state.movies.find((m) => m.id === state.activeMovieId);
    if (!movie) return;

    const candidate = elements.adminVideoUrl.value.trim();
    if (!isSafeVideoUrl(candidate)) {
      elements.adminVideoFeedback.textContent =
        'Iltimos, to‘g‘ri va xavfsiz https:// yoki mahalliy ./assets/ havolasini kiriting.';
      return;
    }

    state.adminVideos[movie.id] = candidate;
    saveAdminVideos();
    renderPlayerStage(movie);
    elements.adminVideoFeedback.textContent = 'Rasmiy video havolasi saqlandi.';
  });

  elements.adminVideoClear.addEventListener('click', () => {
    if (!state.activeMovieId) return;
    const movie = state.movies.find((m) => m.id === state.activeMovieId);
    if (!movie) return;

    delete state.adminVideos[movie.id];
    saveAdminVideos();
    renderPlayerStage(movie);
    elements.adminVideoFeedback.textContent = 'Ulangan video havolasi olib tashlandi.';
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      const modal = modalId ? document.getElementById(modalId) : null;
      if (modal) closeModal(modal);
    });
  });

  [elements.detailModal, elements.watchModal, elements.infoModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-info-modal');
      if (key) openInfoModal(key);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!elements.watchModal.hidden) {
        closeModal(elements.watchModal);
        return;
      }
      if (!elements.detailModal.hidden) {
        closeModal(elements.detailModal);
        return;
      }
      if (!elements.infoModal.hidden) {
        closeModal(elements.infoModal);
        return;
      }
      if (!elements.headerSearchPanel.hidden) {
        toggleHeaderSearch(false);
      }
      if (!elements.mobileNavDrawer.hidden) {
        toggleMobileMenu(false);
      }
    }

    if (
      e.key === '/' &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA' &&
      document.activeElement?.tagName !== 'SELECT'
    ) {
      e.preventDefault();
      toggleHeaderSearch(true);
    }
  });
}

function bootstrap() {
  state.favorites = loadStoredFavorites();
  state.adminVideos = loadAdminVideos();
  bindEvents();
  initCatalog();
}

bootstrap();

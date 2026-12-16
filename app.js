{
const LV = ['A2', 'B1', 'B2', 'C1'];
const STEPS = [1, 3, 7, 14, 30, 60];
const FOCI = ['detail', 'main_idea', 'inference', 'vocab', 'attitude'];
const ACC = [['en-GB', 'gb'], ['en-US', 'us'], ['en-AU', 'au'], ['en-IN', 'in']];

const I = {
  kk: {
    hi: 'Сәлем! Бүгінгі жоспар дайын', streak: 'күн қатарынан', level: 'деңгейің', words: 'сөз сөздікте',
    today: 'Бүгінгі сабақ', start: 'Бастау', review: 'Қайталау', reviewN: n => `Бүгін қайталайтын ${n} сөз`, noReview: 'Бүгін қайталайтын сөз жоқ',
    flash: 'Флэшкарта', byLevel: 'Деңгейлер бойынша прогресс', weak: 'Әлсіз жерің', home: 'Басты', vocab: 'Сөздік', progress: 'Прогресс',
    allLv: 'Деңгей', topic: 'Тақырып', all: 'Барлығы', done: 'Орындалды', min: 'мин', words_: 'сөз',
    listen: 'Мәтінді тыңдау', stop: 'Тоқтату', q: (i, n) => `Сұрақ ${i} / ${n}`, correct: 'Дұрыс.', wrong: 'Қате.', check: 'Тексеру', typeHere: 'Жауабыңды жаз…', rightAns: 'Дұрыс жауап', write: 'Өзің жаз', voiceM: 'Ер дауысы', voiceF: 'Әйел дауысы', auto: 'Автоматты (ең жақсысы)', test: 'Тыңдап көру', voiceTip: 'Ең табиғи дауыстар Microsoft Edge браузерінде («Natural» деп белгіленген) және Chrome-да («Google» дауыстары). iPhone-да: Баптаулар → Арнайы мүмкіндіктер → Айтылатын мазмұн → Дауыстар бөлімінен «Enhanced/Premium» дауысын жүктеп алуға болады.',
    result: 'Нәтиже', next: 'Келесі тапсырма', again: 'Қайта орындау', toList: 'Тізімге оралу',
    translation: 'Аудармасы', add: 'Сөздігіме қосу', added: 'Сөздікте бар', remove: 'Сөздіктен алу', close: 'Жабу',
    noGloss: 'Бұл сөздің аудармасы тапсырмада жоқ. Өзің жазып қос:', yourTr: 'Қазақша аудармасы',
    listenN: n => `Тыңдалды: ${n} рет`, pass1: '1-тыңдау: жалпы мағына', pass2: 'Қайта тыңдап, нақты жауаптарды тап',
    locked: 'Транскрипт барлық сұраққа жауап бергеннен кейін ашылады', transcript: 'Транскрипт', prevLine: 'Алдыңғы сөйлем',
    accent: { gb: 'Британ', us: 'Америка', au: 'Австралия', in: 'Үнді' }, noVoice: 'Бұл құрылғыда ағылшын дауысы табылмады.',
    myWords: 'Менің сөздігім', due: 'Бүгін қайталау керек', empty: 'Сөздік әзірге бос. Мәтінде белгісіз сөзді басып, «Сөздігіме қосу» деп белгіле.',
    modes: { card: 'Флэшкарта', rev: 'Керісінше', gap: 'Бос орын', ear: 'Тыңдап жазу' },
    show: 'Аудармасын көру', check: 'Тексеру', how: 'Есіңе қаншалықты түсті?', r0: 'Білмедім', r1: 'Қиын', r2: 'Білдім',
    tom: 'ертең', inD: n => `${n} күннен соң`, fromT: 'мәтінінен', inText: 'Мәтінде', sessionDone: 'Бүгінгі қайталау бітті. Жарайсың!',
    typeEn: 'Ағылшынша жаз', answer: 'Дұрыс жауап', nextW: 'Келесі сөз',
    stats: 'Статистика', tasksDone: 'тапсырма орындалды', acc: 'дұрыс жауап', byType: 'Сұрақ түрлері бойынша',
    focus: { detail: 'Нақты ақпарат', main_idea: 'Негізгі ой', inference: 'Жасырын ой (inference)', vocab: 'Сөз мағынасы', attitude: 'Автордың көзқарасы' },
    settings: 'Баптаулар', myLevel: 'Менің деңгейім', speed: 'Дауыс жылдамдығы', voice: 'Акцент',
    fbIn: 'Google арқылы кіру', fbInSub: 'Прогресің бұлтта сақталады, кез келген құрылғыдан жалғастырасың', fbAcc: 'Аккаунт', fbAs: n => `Кірдің: ${n}`, fbOut: 'Шығу', fbErr: 'Кіру сәтсіз болды. Сілтемені Chrome не Safari браузерінде ашып көр.', fbWait: 'Жүктеліп жатыр, сәл күте тұр…', fbSynced: 'Прогресс бұлтқа сақталып тұр ✓', fbNeed: 'Рейтинг тақтасын көру үшін аккаунтпен кір.',
    pts: 'ұпай', ptsShort: 'ұпай', leaders: 'Көшбасшылар тақтасы', leadersSub: 'Достарыңмен ұпай жарысы', week: 'Осы апта', allTime: 'Барлық уақыт',
    nick: 'Тақтадағы атың (лақап ат)', join: 'Тақтаға қосылу', leave: 'Тақтадан шығу', onBoard: n => `Сен тақтадасың: ${n}`, you: 'сен',
    noBoard: 'Ортақ тақта тек Claude-тағы сайтта жұмыс істейді: Claude аккаунтыңмен кіріп аш. Ұпайларың бәрібір осы құрылғыда жиналады.',
    denied: 'Тақтаға жазу құқығың жоқ. Сайт иесі сені сайтқа Editor (өңдеуші) ретінде шақыруы керек.', boardEmpty: 'Әзірге ешкім жоқ. Бірінші бол!',
    boardSlow: 'Тақта әлі жүктелмеді, сәл күте тұр…', boardErr: 'Тақтаны жүктеу мүмкін болмады.',
    rulesT: 'Ұпай қалай жиналады', rules: ['Тест сұрағына дұрыс жауап: 10 ұпай', 'Жазбаша сұраққа дұрыс жауап: 15 ұпай', 'Тапсырманы аяқтау: +20 ұпай', 'Деңгей коэффициенті: A1 ×1, A2 ×1.2, B1 ×1.5, B2 ×1.8, C1 ×2', 'Сөз қайталау («Білдім»): 3 ұпай, күніне 60-қа дейін', 'Күн сайын кіру сериясы: 5 ұпай × серия күні (50-ге дейін)', 'Ұпай тек тапсырманы бірінші рет орындағанда беріледі'],
    tests: 'Бақылау', testsSub: 'Таймермен өтетін бақылау жұмыстары', tStart: 'Бастау', tSubmit: 'Тапсыру', tLeft: 'Қалған уақыт', tParts: n => `${n} бөлім`, tQs: n => `${n} сұрақ`, tMin: n => `${n} минут`,
    tIntro: 'Таймер басталған соң тоқтамайды. Уақыт біткенде жауаптар автоматты түрде тапсырылады. Дұрыс жауаптар тек соңында көрсетіледі.', tTimeUp: 'Уақыт бітті!', tDone: 'Нәтиже', tBest: 'Ең жақсы нәтиже', tRetry: 'Қайта тапсыру', tSure: 'Барлық сұраққа жауап бердің бе? Тапсыру үшін тағы бір рет бас.', tNone: 'Бақылау жұмыстары жақында қосылады.', tPart: 'Бөлім',
    backup: 'Прогресті сақтау', backupNote: 'Прогресс тек осы браузерде сақталады. Басқа құрылғыға көшіру үшін мәтінді көшіріп ал, сосын сол жерде қойып, «Жүктеу» бас.',
    copy: 'Көшіру', copied: 'Көшірілді', load: 'Жүктеу', loaded: 'Жүктелді', badData: 'Мәтін дұрыс емес',
    reading: 'Reading', listening: 'Listening', none: 'Бұл сүзгі бойынша тапсырма жоқ.', notAnswered: 'жауап жоқ',
    src: 'Дереккөз', original: 'Түпнұсқа мәтін, осы сайт үшін жазылған.'
  },
  en: {
    hi: 'Hello! Your plan for today is ready', streak: 'day streak', level: 'your level', words: 'words saved',
    today: "Today's lesson", start: 'Start', review: 'Review', reviewN: n => `${n} words to review today`, noReview: 'No words to review today',
    flash: 'Flashcards', byLevel: 'Progress by level', weak: 'Your weak spot', home: 'Home', vocab: 'Words', progress: 'Progress',
    allLv: 'Level', topic: 'Topic', all: 'All', done: 'Done', min: 'min', words_: 'words',
    listen: 'Listen to the text', stop: 'Stop', q: (i, n) => `Question ${i} of ${n}`, correct: 'Correct.', wrong: 'Not quite.', check: 'Check', typeHere: 'Type your answer…', rightAns: 'Answer', write: 'Write it', voiceM: 'Male voice', voiceF: 'Female voice', auto: 'Automatic (best)', test: 'Test', voiceTip: 'The most natural voices are in Microsoft Edge (marked “Natural”) and in Chrome (the “Google” voices). On iPhone you can download an “Enhanced/Premium” voice in Settings → Accessibility → Spoken Content → Voices.',
    result: 'Result', next: 'Next task', again: 'Try again', toList: 'Back to list',
    translation: 'Translation', add: 'Add to my words', added: 'In my words', remove: 'Remove', close: 'Close',
    noGloss: 'This word has no translation in the task. Write your own:', yourTr: 'Kazakh translation',
    listenN: n => `Played: ${n}×`, pass1: 'First listen: the general idea', pass2: 'Listen again for the details',
    locked: 'The transcript opens after you answer every question', transcript: 'Transcript', prevLine: 'Previous line',
    accent: { gb: 'British', us: 'American', au: 'Australian', in: 'Indian' }, noVoice: 'No English voice was found on this device.',
    myWords: 'My words', due: 'Due today', empty: 'No words yet. Tap an unknown word in a text and choose “Add to my words”.',
    modes: { card: 'Flashcard', rev: 'Reverse', gap: 'Fill the gap', ear: 'Listen and type' },
    show: 'Show translation', check: 'Check', how: 'How well did you remember?', r0: 'Forgot', r1: 'Hard', r2: 'Knew it',
    tom: 'tomorrow', inD: n => `in ${n} days`, fromT: 'from', inText: 'In the text', sessionDone: 'Review done for today. Well done!',
    typeEn: 'Type the English word', answer: 'Answer', nextW: 'Next word',
    stats: 'Statistics', tasksDone: 'tasks done', acc: 'correct answers', byType: 'By question type',
    focus: { detail: 'Detail', main_idea: 'Main idea', inference: 'Inference', vocab: 'Word meaning', attitude: "Writer's attitude" },
    settings: 'Settings', myLevel: 'My level', speed: 'Voice speed', voice: 'Accent',
    fbIn: 'Sign in with Google', fbInSub: 'Your progress is saved in the cloud, continue on any device', fbAcc: 'Account', fbAs: n => `Signed in: ${n}`, fbOut: 'Sign out', fbErr: 'Sign-in failed. Try opening the link in Chrome or Safari.', fbWait: 'Loading, please wait…', fbSynced: 'Progress is synced to the cloud ✓', fbNeed: 'Sign in to see the leaderboard.',
    pts: 'points', ptsShort: 'pts', leaders: 'Leaderboard', leadersSub: 'Compete with your friends', week: 'This week', allTime: 'All time',
    nick: 'Your name on the board (nickname)', join: 'Join the board', leave: 'Leave the board', onBoard: n => `You are on the board as ${n}`, you: 'you',
    noBoard: 'The shared board works only in the Claude version of the site: open it signed in to Claude. Your points are still counted on this device.',
    denied: "You can't write to the board. The site owner needs to invite you as an Editor.", boardEmpty: 'Nobody here yet. Be the first!',
    boardSlow: 'The board has not loaded yet, please wait…', boardErr: 'The board could not be loaded.',
    rulesT: 'How to earn points', rules: ['Correct multiple-choice answer: 10 pts', 'Correct written answer: 15 pts', 'Finishing a task: +20 pts', 'Level bonus: A1 ×1, A2 ×1.2, B1 ×1.5, B2 ×1.8, C1 ×2', 'Word review (“Knew it”): 3 pts, up to 60 a day', 'Daily streak: 5 pts × streak days (up to 50)', 'Points are given only the first time you finish a task'],
    tests: 'Tests', testsSub: 'Timed reading tests', tStart: 'Start', tSubmit: 'Submit', tLeft: 'Time left', tParts: n => `${n} parts`, tQs: n => `${n} questions`, tMin: n => `${n} minutes`,
    tIntro: 'Once the timer starts it does not stop. When time is up, your answers are submitted automatically. Correct answers are shown only at the end.', tTimeUp: 'Time is up!', tDone: 'Result', tBest: 'Best result', tRetry: 'Try again', tSure: 'Have you answered everything? Press again to submit.', tNone: 'Tests are coming soon.', tPart: 'Part',
    backup: 'Back up progress', backupNote: 'Progress is saved only in this browser. To move it, copy the text, paste it on the other device and press “Load”.',
    copy: 'Copy', copied: 'Copied', load: 'Load', loaded: 'Loaded', badData: 'That text is not valid',
    reading: 'Reading', listening: 'Listening', none: 'No tasks for this filter.', notAnswered: 'unanswered',
    src: 'Source', original: 'Original text written for this site.'
  }
};
const TOPICS = {
  daily: ['Күнделікті өмір', 'Daily life'], food: ['Тамақ', 'Food'], travel: ['Саяхат', 'Travel'], health: ['Денсаулық', 'Health'],
  sport: ['Спорт', 'Sport'], work: ['Жұмыс', 'Work'], tech: ['Технология', 'Technology'], nature: ['Табиғат', 'Nature'],
  science: ['Ғылым', 'Science'], history: ['Тарих', 'History'], culture: ['Мәдениет', 'Culture'], people: ['Адамдар', 'People'],
  mind: ['Психология', 'Mind'], philosophy: ['Философия', 'Philosophy'], books: ['Кітаптар', 'Books'], news: ['Жаңалықтар', 'News'], growth: ['Жеке даму', 'Self-development'], space: ['Ғарыш', 'Space'], art: ['Өнер', 'Art'], society: ['Қоғам', 'Society'], language: ['Тіл', 'Language'], facts: ['Қызық фактілер', 'Fun facts'], city: ['Қала', 'City'], money: ['Ақша', 'Money']
};

/* ---------- state ---------- */
const KEY = 'readlisten-v1';
const def = () => ({ lang: 'kk', level: 'A2', rate: 0.95, accent: 'gb', vM: '', vF: '', pts: 0, wk: '', wpts: 0, rev: ['', 0], nick: '', board: false, tests: {}, tRun: null, results: {}, vocab: {}, days: [] });
let S;
try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = def(); }
if (!['A2', 'B1', 'B2', 'C1'].includes(S.level)) S.level = 'A2';
var FBON = !!document.querySelector('script[src^="firebase.js"]'), CLOUD_OK = false, CLOUD_T = null, CLOUD_DIRTY = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} cloudPush(); };
const t = () => I[S.lang];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => ymd(new Date());
const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const topicName = k => (TOPICS[k] || [k, k])[S.lang === 'kk' ? 0 : 1];
const touch = () => { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); const k = streak(); if (k >= 2) addPts(Math.min(50, 5 * k)); } save(); };
function streak() {
  const set = new Set(S.days); let n = 0; const d = new Date();
  if (!set.has(ymd(d))) d.setDate(d.getDate() - 1);
  while (set.has(ymd(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const dueWords = () => Object.values(S.vocab).filter(v => v.due <= today());

/* ---------- points & leaderboard ---------- */
const LVM = { A1: 1, A2: 1.2, B1: 1.5, B2: 1.8, C1: 2 };
const weekKey = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ymd(d); };
const weekPts = () => S.wk === weekKey() ? S.wpts : 0;
function addPts(n) {
  n = Math.round(n); if (!(n > 0)) return;
  const w = weekKey(); if (S.wk !== w) { S.wk = w; S.wpts = 0; }
  S.pts += n; S.wpts += n; save(); toast(`+${n} ${t().ptsShort}`); syncBoard();
}
let toastT = null;
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 1800);
}
let DB = null, UID = null, unsubB = null, syncT = null, syncing = false;
const BOARD = { rows: null, state: 'idle', tab: 'week', denied: false };
(async () => {
  try {
    const c = window.claude; if (!c || typeof c.use !== 'function') return;
    const [db, u] = await Promise.all([c.use('db'), c.use('user')]);
    DB = db; UID = u ? await u.id() : null;
    if (location.hash === '#leaders') render();
    syncBoard();
  } catch (e) { DB = null; }
})();
const homeish = () => /^#?(home|progress|leaders)?$/.test(location.hash);
function onFb() {
  const F = window.FB; if (!F || window.claude) return;
  const u = F.user;
  if (u && UID !== u.uid) { if (unsubB) { try { unsubB(); } catch (e) {} unsubB = null; } BOARD.rows = null; BOARD.denied = false; DB = F.db; UID = u.uid; CLOUD_OK = false; cloudPull(); }
  else if (!u && UID) { if (unsubB) { try { unsubB(); } catch (e) {} unsubB = null; } DB = null; UID = null; CLOUD_OK = false; BOARD.rows = null; }
  if (homeish()) render();
}
window.addEventListener('fbauth', onFb);
async function cloudPull() {
  const uid = UID;
  try {
    const s = await DB.doc('users/' + uid).get();
    if (uid !== UID) return;
    if (s.exists) { let c = null; try { c = JSON.parse((s.data() || {}).s || 'null'); } catch (e) {} if (c && typeof c === 'object') mergeCloud(c); }
    CLOUD_OK = true; save(); cloudPush(true); syncBoard();
  } catch (e) { console.warn('cloud pull', e); }
  if (homeish()) render();
}
function mergeCloud(c) {
  const lt = (a, b) => String(a || '') < String(b || '');
  for (const k of ['results', 'tests']) for (const [id, r] of Object.entries(c[k] || {})) {
    const m = S[k][id]; if (!r) continue;
    if (!m) S[k][id] = r;
    else if (k === 'tests') S[k][id] = Object.assign({}, lt(m.at, r.at) ? r : m, { best: Math.max(m.best || 0, r.best || 0) });
    else if (lt(m.at, r.at)) S[k][id] = r;
  }
  for (const [w, v] of Object.entries(c.vocab || {})) { const m = S.vocab[w]; if (v && (!m || lt(m.due, v.due))) S.vocab[w] = v; }
  S.days = [...new Set([...(S.days || []), ...(c.days || [])])].sort().slice(-400);
  S.pts = Math.max(+S.pts || 0, +c.pts || 0);
  if (c.wk && lt(S.wk, c.wk)) { S.wk = c.wk; S.wpts = +c.wpts || 0; } else if (c.wk && c.wk === S.wk) S.wpts = Math.max(+S.wpts || 0, +c.wpts || 0);
  if (Array.isArray(c.rev) && (lt(S.rev[0], c.rev[0]) || (c.rev[0] === S.rev[0] && c.rev[1] > S.rev[1]))) S.rev = c.rev;
  if (!S.nick && c.nick) S.nick = String(c.nick).slice(0, 24);
  if (c.board && S.nick) S.board = true;
}
function cloudPush(now) {
  if (!CLOUD_OK || !DB || !UID || window.claude) return;
  CLOUD_DIRTY = true; clearTimeout(CLOUD_T);
  const go = () => { if (!CLOUD_DIRTY || !CLOUD_OK || !DB || !UID) return; CLOUD_DIRTY = false; const st = Object.assign({}, S, { tRun: null }); DB.doc('users/' + UID).set({ s: JSON.stringify(st), at: Date.now() }).catch(e => { CLOUD_DIRTY = true; console.warn('cloud push', e); }); };
  if (now) go(); else CLOUD_T = setTimeout(go, 2500);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && CLOUD_DIRTY) cloudPush(true); });
function fbBox(compact) {
  if (!FBON) return '';
  const u = window.FB && window.FB.user;
  if (u && UID) return compact ? '' : `<section class="sec"><h2>${t().fbAcc}</h2><div class="mute">${esc(t().fbAs(u.name || u.email || ''))}</div><p class="note" style="margin:0">${CLOUD_OK ? t().fbSynced : t().fbWait}</p><button class="btn alt" id="fbout">${t().fbOut}</button></section>`;
  return `<section class="sec"><button class="btn" id="fbin" style="width:100%">${t().fbIn}</button><p class="note" style="margin:6px 0 0">${t().fbInSub}</p></section>`;
}
function syncBoard() {
  if (!S.board || !S.nick || !DB || !UID || BOARD.denied) return;
  clearTimeout(syncT);
  syncT = setTimeout(async () => {
    if (syncing) { syncBoard(); return; }
    syncing = true;
    try {
      await DB.doc('leaderboard/' + UID).set({ nick: S.nick.slice(0, 24), total: S.pts, week: weekPts(), wk: weekKey(), level: S.level, tasks: Object.keys(S.results).length });
    } catch (e) { if (e && (e.code === 'invalid_argument' || e.code === 'permission-denied')) { BOARD.denied = true; updBoard(); } }
    syncing = false;
  }, 1200);
}
function subBoard() {
  if (unsubB || !DB) return;
  BOARD.state = 'loading';
  const tm = setTimeout(() => { if (BOARD.state === 'loading') { BOARD.state = 'slow'; updBoard(); } }, 10000);
  try {
    unsubB = DB.collection('leaderboard').orderBy('total', 'desc').limit(300).onSnapshot(sn => {
      if (!sn.metadata.fromCache) clearTimeout(tm);
      BOARD.rows = sn.docs.filter(d => d.exists).map(d => { const v = d.data() || {}; return { id: d.id, nick: String(v.nick || '?').slice(0, 24), total: +v.total || 0, week: v.wk === weekKey() ? (+v.week || 0) : 0, level: String(v.level || '') }; });
      BOARD.state = 'ok'; updBoard();
    }, () => { clearTimeout(tm); BOARD.state = 'err'; unsubB = null; updBoard(); });
  } catch (e) { clearTimeout(tm); BOARD.state = 'err'; }
}
function boardList() {
  if (!DB) return FBON ? `<p class="note">${t().fbNeed}</p><button class="btn" id="fbin">${t().fbIn}</button>` : `<p class="note">${t().noBoard}</p>`;
  if (BOARD.state === 'err') return `<p class="note">${t().boardErr}</p>`;
  if (!BOARD.rows) return `<p class="mute">${BOARD.state === 'slow' ? t().boardSlow : '…'}</p>`;
  const wk = BOARD.tab === 'week';
  const rows = BOARD.rows.slice().filter(r => !wk || r.week > 0).sort((a, b) => wk ? b.week - a.week : b.total - a.total);
  if (!rows.length) return `<p class="mute">${t().boardEmpty}</p>`;
  return `<ol class="board">${rows.slice(0, 100).map((r, i) => `<li class="${r.id === UID ? 'me' : ''}"><span class="rk">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span><b>${esc(r.nick)}${r.id === UID ? ` <small>(${t().you})</small>` : ''}</b><span class="lv">${esc(r.level)}</span><span class="pt">${wk ? r.week : r.total}</span></li>`).join('')}</ol>`;
}
function updBoard() { const el = document.getElementById('blist'); if (el) el.innerHTML = boardList(); const d = document.getElementById('bdenied'); if (d) d.hidden = !BOARD.denied; }
function leaders() {
  if (DB) subBoard();
  const joined = S.board && S.nick;
  return `<main class="wrap"><div class="head" style="border:0;margin:0"><div class="t"><b style="font:800 26px Manrope,sans-serif">${t().leaders}</b><span class="mute">${t().leadersSub}</span></div></div>
    <section class="sec"><div class="stats" style="color:var(--ink)">${[[weekPts(), t().week], [S.pts, t().allTime], [streak(), t().streak]].map(([a, b]) => `<div style="background:var(--soft)"><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>
    ${DB ? `<section class="sec">${joined ? `<div class="mute">${esc(t().onBoard(S.nick))}</div><button class="btn alt" id="bleave">${t().leave}</button>` : `<label class="mute" for="nick">${t().nick}</label><div class="wr"><input id="nick" maxlength="24" autocomplete="nickname" value="${esc(S.nick)}"><button class="btn" id="bjoin">${t().join}</button></div>`}
      <p class="note" id="bdenied" ${BOARD.denied ? '' : 'hidden'}>${t().denied}</p></section>` : ''}
    <section class="sec"><div class="chips"><button class="chip ${BOARD.tab === 'week' ? 'on' : ''}" data-btab="week">${t().week}</button><button class="chip ${BOARD.tab === 'all' ? 'on' : ''}" data-btab="all">${t().allTime}</button></div>
      <div id="blist">${boardList()}</div></section>
    <section class="sec"><h2>${t().rulesT}</h2><ul class="rules">${t().rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section></main>`;
}

/* ---------- timed tests ---------- */
let TESTS = [];
let tTick = null, tConfirm = false;
const tById = id => TESTS.find(x => x.id === id);
const tQcount = x => x.parts.reduce((a, p) => a + p.questions.length, 0);
function testsView() {
  const lv = F.level || S.level;
  const pool = TESTS.filter(x => x.level === lv);
  return `<main class="wrap"><div class="head" style="border:0;margin:0"><div class="t"><b style="font:800 26px Manrope,sans-serif">${t().tests}</b><span class="mute">${t().testsSub}</span></div></div>
    <section class="sec"><div class="chips">${LV.map(l => `<button class="chip ${l === lv ? 'on' : ''}" data-flv="${l}">${l}</button>`).join('')}</div></section>
    <section class="sec">${pool.length ? pool.map(x => { const r = S.tests[x.id]; return `<a class="item" href="#x-${esc(x.id)}"><div class="ic">⏱</div><div class="t"><b>${esc(x.title)}</b><span>${t().tParts(x.parts.length)} · ${t().tQs(tQcount(x))} · ${t().tMin(x.minutes)}</span></div>${r ? `<span class="done">${r.best}/${r.total}</span>` : `<span class="go">${t().tStart}</span>`}</a>`; }).join('') : `<p class="mute">${t().tNone}</p>`}</section></main>`;
}
const tLeftMs = () => S.tRun ? S.tRun.end - Date.now() : 0;
const mmss = ms => { const s2 = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, '0')}`; };
function testView(id) {
  const x = tById(id); if (!x) return `<main class="wrap"><p>404</p></main>`;
  const run = S.tRun && S.tRun.id === id ? S.tRun : null;
  const head = `<div class="head"><a class="back" href="#tests" aria-label="${t().tests}">${ic('back')}</a><div class="t"><span class="mute">${t().tests} · ${esc(x.level)}</span><b>${esc(x.title)}</b></div>${run && !run.done ? `<span class="timer" id="timer">${mmss(tLeftMs())}</span>` : `<span class="lv">${esc(x.level)}</span>`}</div>`;
  if (!run) {
    const r = S.tests[x.id];
    return `<main class="wrap">${head}<section class="sec"><div class="stats" style="color:var(--ink)">${[[x.parts.length, t().tPart], [tQcount(x), t().tQs('').trim()], [x.minutes, t().min]].map(([a, b]) => `<div style="background:var(--soft)"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      <p class="note">${t().tIntro}</p>${r ? `<div class="mute">${t().tBest}: ${r.best}/${r.total}</div>` : ''}<button class="btn" id="tstart">${t().tStart}</button></section></main>`;
  }
  const done = run.done; let qn = 0, score = 0;
  const parts = x.parts.map((p, pi) => {
    const qs = p.questions.map((q, qi) => {
      const k = pi + '-' + qi, a = run.ans[k]; qn++;
      let ok = false;
      if (done) ok = q.type === 'write' ? checkWrite(q, a || '') : a === q.answer;
      if (ok) score++;
      let body;
      if (q.type === 'write') {
        body = done ? `<div class="opt ${ok ? 'ok' : 'no'}">${esc(a || '—')}</div>${ok ? '' : `<div class="opt ok">${t().rightAns}: ${esc(q.accept[0])}</div>`}`
          : `<input class="tin" data-tk="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t().typeHere}" value="${esc(a || '')}">`;
      } else body = q.options.map((o, j) => {
        const cls = done ? (j === q.answer ? 'ok' : j === a ? 'no' : '') : (j === a ? 'sel' : '');
        return `<button class="opt ${cls}" data-tq="${k}" data-to="${j}" ${done ? 'disabled' : ''}>${String.fromCharCode(65 + j)}. ${esc(o)}</button>`;
      }).join('');
      const exp = done && q.explain_kk ? `<div class="exp ${ok ? '' : 'no'}">${ok ? t().correct : t().wrong} ${esc(q.explain_kk)}</div>` : '';
      return `<div class="q"><div class="k">${qn} · ${esc(t().focus[q.focus] || q.focus || '')}</div><div class="p">${esc(q.prompt)}</div>${body}${exp}</div>`;
    }).join('');
    const text = p.text.map((para, i) => `<p>${p.labels ? `<b>${String.fromCharCode(65 + i)}</b> ` : ''}${esc(para)}</p>`).join('');
    return `<section class="sec"><h2>${t().tPart} ${pi + 1}: ${esc(p.title)}</h2>${p.instructions ? `<p class="note">${esc(p.instructions)}</p>` : ''}<div class="text">${text}</div>${p.source ? `<div class="src">${esc(p.source)}</div>` : ''}<section class="qs">${qs}</section></section>`;
  }).join('');
  const foot = done ? `<div class="sum"><span>${run.timeUp ? t().tTimeUp + ' ' : ''}${t().tDone}</span><b>${score} / ${qn}</b><div class="btns"><button class="btn alt" id="tretry">${t().tRetry}</button></div></div>`
    : `<div class="sum"><span id="tsure" class="mute">${tConfirm ? t().tSure : ''}</span><div class="btns"><button class="btn" id="tsubmit">${t().tSubmit}</button></div></div>`;
  return `<main class="wrap">${head}${parts}${foot}</main>`;
}
function tStartRun(id) { const x = tById(id); S.tRun = { id, end: Date.now() + x.minutes * 60000, ans: {}, done: false }; save(); tConfirm = false; render(); window.scrollTo(0, 0); tLoop(); }
function tLoop() {
  clearInterval(tTick);
  if (!S.tRun || S.tRun.done) return;
  tTick = setInterval(() => {
    if (!S.tRun || S.tRun.done) { clearInterval(tTick); return; }
    const el = document.getElementById('timer'); if (el) { el.textContent = mmss(tLeftMs()); el.classList.toggle('low', tLeftMs() < 120000); }
    if (tLeftMs() <= 0) tFinish(true);
  }, 500);
}
function tFinish(timeUp) {
  const run = S.tRun; if (!run || run.done) return;
  const inputs = document.querySelectorAll('.tin'); inputs.forEach(i => { run.ans[i.dataset.tk] = i.value; });
  const x = tById(run.id); let score = 0, total = 0;
  x.parts.forEach((p, pi) => p.questions.forEach((q, qi) => { total++; const a = run.ans[pi + '-' + qi]; if (q.type === 'write' ? checkWrite(q, a || '') : a === q.answer) score++; }));
  run.done = true; run.timeUp = !!timeUp; clearInterval(tTick);
  const prev = S.tests[x.id];
  S.tests[x.id] = { best: Math.max(score, prev ? prev.best : 0), total, last: score, at: today() };
  if (!prev) addPts(score * 15 * (LVM[x.level] || 1));
  touch(); save(); render(); window.scrollTo(0, 0);
}

/* ---------- data ---------- */
let TASKS = [];
const byId = id => TASKS.find(x => x.id === id);
const app = document.getElementById('app');
const sheet = document.getElementById('sheet');
const nav = document.getElementById('nav');

/* ---------- speech ---------- */
const SY = window.speechSynthesis;
let voices = [];
const loadVoices = () => { if (SY) voices = SY.getVoices().filter(v => /^en[-_]/i.test(v.lang)); };
if (SY) { loadVoices(); SY.onvoiceschanged = () => { loadVoices(); if (location.hash.startsWith('#t-')) refreshAccents(); if (location.hash === '#progress') render(); }; }
const vscore = v => {
  const n = v.name;
  let k = 0;
  if (/natural|neural/i.test(n)) k += 10;
  if (/online/i.test(n)) k += 4;
  if (/premium|enhanced/i.test(n)) k += 8;
  if (/google/i.test(n)) k += 6;
  if (/siri/i.test(n)) k += 7;
  if (/compact|espeak|robot|novelty|zarvox|whisper|bad news|bells|bubbles|cellos|jester|organ|trinoids|albert|fred|junior|ralph|superstar|wobble|boing/i.test(n)) k -= 20;
  if (!v.localService) k += 1;
  return k;
};
const vfor = acc => {
  const code = (ACC.find(a => a[1] === acc) || ACC[0])[0].toLowerCase();
  return voices.filter(v => v.lang.replace('_', '-').toLowerCase() === code).sort((a, b) => vscore(b) - vscore(a));
};
const hasAcc = acc => vfor(acc).length > 0;
const byName = n => n && voices.find(v => v.name === n);
const FEM = /female|samantha|karen|moira|tessa|victoria|fiona|serena|\bkate\b|susan|hazel|libby|sonia|jenny|aria|zira|natasha|neerja|emma|\bava\b|allison|michelle|clara|catherine|heera|veena|isha|nancy|\bsara\b|joanna|salli|kimberly|kendra|\bivy\b|\bamy\b|olivia|nicole|\bleah\b|maisie|elizabeth|abbi|bella|hollie|\bmia\b|annette|freya|aisha|cora|elsie|emily|esther|holly|\bjane\b|jessa|jessica|\btina\b|martha|shelley|sandy|grandma|\bflo\b|kathy|vicki|\bzoe\b|ashley|aoife|ananya|kavya|google us english$/i;
const MAL = /\bmale\b|daniel|\balex\b|fred|oliver|arthur|rishi|aaron|gordon|\bryan\b|\bguy\b|thomas|christopher|\beric\b|brian|andrew|william|prabhat|\btom\b|\blee\b|reed|rocko|eddy|grandpa|ralph|albert|junior|bruce|davis|\btony\b|jason|roger|steffan|liam|mitchell|\bken\b|james|elliot|alfie|ethan|noah|connor|duncan|hugo|\bkai\b|\bluke\b|\bneil\b|ravi|jacob|\bevan\b|nathan|george|david|\bmark\b|\bsean\b|matthew|joey|justin|russell|geraint|\bsam\b|aarav|kunal|\bdarren\b|\bken\b/i;
const vgen = v => FEM.test(v.name) ? 'f' : MAL.test(v.name) ? 'm' : '';
// gender of a speaker in the current task: listening tasks carry voices {A,B}; reading uses a stable pick per task
function genderOf(speaker) {
  const x = CUR && CUR.task;
  if (x && x.voices && x.voices[speaker]) return x.voices[speaker];
  if (x && x.voices && speaker === 'B') return x.voices.A === 'm' ? 'f' : 'm';
  if (x) { let h = 0; for (const c of x.id) h = (h * 31 + c.charCodeAt(0)) | 0; return (Math.abs(h) % 2) ? 'm' : 'f'; }
  return 'f';
}
function pickVoice(speaker) {
  const g = genderOf(speaker);
  const own = byName(g === 'm' ? S.vM : S.vF);
  const x = CUR && CUR.task;
  const same = x && x.voices && x.voices.B && x.voices.A === x.voices.B;
  if (own && !(same && speaker === 'B')) return own;
  let list = vfor(S.accent); if (!list.length) list = voices.slice().sort((a, b) => vscore(b) - vscore(a));
  if (!list.length) return null;
  let pool = list.filter(v => vgen(v) === g);
  if (!pool.length) { const any = voices.filter(v => vgen(v) === g).sort((a, b) => vscore(b) - vscore(a)); if (any.length) pool = any; }
  if (!pool.length) return list[0];
  if (same && speaker === 'B') { const a = own || pool[0]; return pool.find(v => v !== a) || a; }
  return pool[0];
}
function utter(text, speaker, rate) {
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(speaker);
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
  const g = genderOf(speaker);
  // if the chosen voice's gender is unknown or wrong, shift pitch towards the wanted one
  const vg = v ? vgen(v) : '';
  u.pitch = vg === g ? 1 : g === 'm' ? 0.8 : 1.2;
  const x = CUR && CUR.task;
  if (vg === g && x && x.voices && x.voices.B && x.voices.A === x.voices.B && speaker === 'B' && v === pickVoice('A')) u.pitch = g === 'm' ? 0.85 : 1.15;
  u.rate = rate || S.rate;
  return u;
}
function sayWord(w) { if (!SY) return; SY.cancel(); SY.speak(utter(w, 'A', 0.85)); }

/* ---------- nav ---------- */
const ICON = {
  home: '<path d="M3 11l9-7 9 7v9H3z"/>',
  read: '<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  ear: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
  voc: '<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>',
  prog: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  spk: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>'
};
const ic = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ICON[k]}</svg>`;
function drawNav(cur) {
  const L = [['home', 'home', t().home], ['reading', 'read', 'Reading'], ['tests', 'clock', t().tests], ['vocab', 'voc', t().vocab], ['progress', 'prog', t().progress]];
  nav.innerHTML = L.map(([h, k, n]) => `<a href="#${h}" class="${cur === h ? 'on' : ''}">${ic(k)}${esc(n)}</a>`).join('');
}

/* ---------- views ---------- */
function home() {
  const lvl = S.level;
  const nextOf = skill => TASKS.find(x => x.level === lvl && x.skill === skill && !S.results[x.id]) || TASKS.find(x => x.skill === skill && !S.results[x.id]);
  const r = nextOf('reading'), due = dueWords().length;
  const foc = focusStats().filter(f => f.n >= 3).sort((a, b) => a.p - b.p)[0];
  const itm = (x, cls, k) => x ? `<a class="item" href="#t-${esc(x.id)}"><div class="ic ${cls}">${ic(k)}</div><div class="t"><b>${esc(x.title)}</b><span>${x.skill === 'reading' ? 'Reading' : 'Listening'} · ${esc(x.level)} · ${esc(topicName(x.topic))} · ${esc(x.minutes)} ${t().min}</span></div><span class="go">${t().start}</span></a>` : '';
  return `<header class="top"><div class="wrap">
    <div class="bar"><a class="logo" href="#home">ReadListen</a><div class="lang"><button data-lang="kk" class="${S.lang === 'kk' ? 'on' : ''}">KZ</button><button data-lang="en" class="${S.lang === 'en' ? 'on' : ''}">EN</button></div></div>
    <h1>${t().hi}</h1>
    <div class="stats"><div><b>${streak()}</b><span>${t().streak}</span></div><div><b>${S.pts}</b><span>${t().pts}</span></div><div><b>${Object.keys(S.vocab).length}</b><span>${t().words}</span></div></div>
  </div></header>
  <main class="wrap">
    ${fbBox(true)}
    <section class="sec"><h2>${t().today}</h2>
      ${window.claude || FBON ? `      <a class="item" href="#leaders"><div class="ic v">🏆</div><div class="t"><b>${t().leaders}</b><span>${t().week}: ${weekPts()} ${t().ptsShort}</span></div><span class="go">›</span></a>` : ''}
      ${itm(r, '', 'read')}
      <a class="item rev" href="#${due ? 'review' : 'vocab'}"><div class="ic v">${ic('voc')}</div><div class="t"><b>${due ? t().reviewN(due) : t().noReview}</b><span>${t().flash}</span></div><span class="go">${t().review}</span></a>
    </section>
    <section class="sec"><h2>${t().byLevel}</h2>${levelRows()}
      ${foc ? `<div class="mute">${t().weak}: ${esc(t().focus[foc.f])} (${foc.p}%)</div>` : ''}
    </section>
  </main>`;
}
function levelRows() {
  return `<div class="rows">${LV.map(l => {
    const all = TASKS.filter(x => x.level === l), d = all.filter(x => S.results[x.id]).length;
    const p = all.length ? Math.round(d / all.length * 100) : 0;
    return `<div class="row"><span>${l}</span><div class="track"><i style="width:${p}%"></i></div><span>${d} / ${all.length}</span></div>`;
  }).join('')}</div>`;
}
let F = { level: null, topic: 'all' };
function list(skill) {
  const lv = F.level || S.level;
  const pool = TASKS.filter(x => x.skill === skill && x.level === lv);
  const topics = [...new Set(pool.map(x => x.topic))];
  const shown = pool.filter(x => F.topic === 'all' || x.topic === F.topic);
  return `<main class="wrap">
    <div class="head" style="border:0;margin:0"><div class="t"><b style="font:800 26px Manrope,sans-serif">${skill === 'reading' ? 'Reading' : 'Listening'}</b></div></div>
    <section class="sec">
      <div class="chips">${LV.map(l => `<button class="chip ${l === lv ? 'on' : ''}" data-flv="${l}">${l}</button>`).join('')}</div>
      <label class="mute" for="ftopic">${t().topic}</label>
      <select id="ftopic"><option value="all">${t().all}</option>${topics.map(k => `<option value="${esc(k)}" ${F.topic === k ? 'selected' : ''}>${esc(topicName(k))}</option>`).join('')}</select>
    </section>
    <section class="sec">${shown.length ? shown.map(x => {
      const r = S.results[x.id];
      return `<a class="item" href="#t-${esc(x.id)}"><div class="ic ${skill === 'listening' ? 'l' : ''}">${ic(skill === 'reading' ? 'read' : 'ear')}</div><div class="t"><b>${esc(x.title)}</b><span>${esc(topicName(x.topic))} · ${esc(x.minutes)} ${t().min}${x.words ? ` · ${esc(x.words)} ${t().words_}` : ''}</span></div>${r ? `<span class="done">${r.score}/${r.total}</span>` : `<span class="go">${t().start}</span>`}</a>`;
    }).join('') : `<p class="mute">${t().none}</p>`}</section>
  </main>`;
}

/* ---------- task ---------- */
const norm = v => String(v).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
function checkWrite(q, txt) {
  const u = norm(txt); if (!u) return false;
  const uw = u.split(' ').length;
  return q.accept.some(a => { const n = norm(a); return u === n || (uw <= n.split(' ').length + 5 && (' ' + u + ' ').includes(' ' + n + ' ')); });
}
const isRight = (q, a) => a !== undefined && (q.type === 'write' ? a.ok : a === q.answer);
let CUR = null; // {task, answers:{}, plays, line, playing}
const splitS = p => p.match(/[^.!?]+[.!?]+["')]*\s*|[^.!?]+$/g) || [p];
function wordify(s) {
  const g = CUR.gl;
  return s.split(/([A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z])/).map((w, i) => {
    if (i % 2 === 0) return esc(w);
    const k = w.toLowerCase().replace(/[’']s$/, '');
    const cls = (g[k] ? ' g' : '') + (S.vocab[k] ? ' m' : '');
    return `<span class="w${cls}" data-w="${esc(k)}">${esc(w)}</span>`;
  }).join('');
}
function bodyHTML(x) {
  let si = 0;
  if (x.skill === 'reading') return x.text.map(p => `<p>${splitS(p).map(s => `<span class="s" data-s="${si++}">${wordify(s)}</span>`).join('')}</p>`).join('');
  return x.lines.map(l => `<p class="line"><b>${esc(l.s)}</b><span class="s" data-s="${si++}">${wordify(l.t)}</span></p>`).join('');
}
const allSent = x => x.skill === 'reading' ? x.text.flatMap(splitS) : x.lines.map(l => l.t);
function task(id) {
  const x = byId(id);
  if (!x) return `<main class="wrap"><p>404</p></main>`;
  if (!CUR || CUR.task.id !== id) {
    const gl = {}; (x.glossary || []).forEach(g => { gl[g.word.toLowerCase()] = g; });
    CUR = { task: x, answers: {}, plays: 0, line: 0, playing: false, gl };
  }
  const n = x.questions.length, nAns = Object.keys(CUR.answers).length, fin = nAns === n;
  const listening = x.skill === 'listening';
  const head = `<div class="head"><a class="back" href="#${x.skill}" aria-label="${t().toList}">${ic('back')}</a><div class="t"><span class="mute">${listening ? 'Listening' : 'Reading'} · ${esc(topicName(x.topic))}${x.words ? ` · ${esc(x.words)} ${t().words_}` : ''}</span><b>${esc(x.title)}</b></div><span class="lv">${esc(x.level)}</span></div>`;
  const player = listening ? `<div class="player">
      <div class="bar"><span id="pass">${CUR.plays < 1 ? t().pass1 : t().pass2}</span><span id="plays">${t().listenN(CUR.plays)}</span></div>
      <div class="prog"><i id="pbar" style="width:${Math.round(CUR.line / x.lines.length * 100)}%"></i></div>
      <div class="pc"><button id="prev" aria-label="${t().prevLine}">⟲</button><button class="play" id="play" aria-label="Play">${CUR.playing ? pauseI : playI}</button><button id="rate" aria-label="${t().speed}">${S.rate}×</button></div>
      <div class="acc" id="acc">${accButtons()}</div>
      ${SY ? '' : `<div>${t().noVoice}</div>`}
    </div>` : `<div class="tools"><button class="btn alt" id="readall">${ic('spk', 18)} ${t().listen}</button></div>`;
  const body = listening ? (fin ? `<h3 style="margin-bottom:10px">${t().transcript}</h3><div class="text">${bodyHTML(x)}</div>` : `<p class="lock">${t().locked}</p>`) : `<div class="text">${bodyHTML(x)}</div>`;
  const qs = x.questions.map((q, i) => {
    const a = CUR.answers[i];
    let opts;
    if (q.type === 'write') {
      opts = a === undefined
        ? `<div class="wr"><input id="wa${i}" data-wq="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t().typeHere}"><button class="btn" data-wchk="${i}">${t().check}</button></div>`
        : `<div class="opt ${a.ok ? 'ok' : 'no'}">${esc(a.text)}</div>${a.ok ? '' : `<div class="opt ok">${t().rightAns}: ${esc(q.accept[0])}</div>`}`;
    } else opts = q.options.map((o, j) => {
      const cls = a === undefined ? '' : j === q.answer ? 'ok' : j === a ? 'no' : '';
      return `<button class="opt ${cls}" data-q="${i}" data-o="${j}" ${a !== undefined ? 'disabled' : ''}>${String.fromCharCode(65 + j)}. ${esc(o)}</button>`;
    }).join('');
    const ok = isRight(q, a);
    const exp = a === undefined ? '' : `<div class="exp ${ok ? '' : 'no'}">${ok ? t().correct : t().wrong} ${esc(q.explain_kk)}</div>`;
    return `<div class="q"><div class="k">${t().q(i + 1, n)} · ${esc(t().focus[q.focus] || q.focus)}${q.type === 'write' ? ` · ✍ ${t().write}` : ''}</div><div class="p">${esc(q.prompt)}</div>${opts}${exp}</div>`;
  }).join('');
  const score = x.questions.filter((q, i) => isRight(q, CUR.answers[i])).length;
  const nextT = TASKS.find(y => y.skill === x.skill && y.level === x.level && y.id !== x.id && !S.results[y.id]);
  const sum = fin ? `<div class="sum"><span>${t().result}</span><b>${score} / ${n}</b><div class="btns">${nextT ? `<a class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="#t-${esc(nextT.id)}">${t().next}</a>` : ''}<button class="btn alt" id="again">${t().again}</button></div></div>` : '';
  const src = x.source && x.source.type !== 'original' ? `<div class="src">${t().src}: ${x.source.url && /^https:\/\//.test(x.source.url) ? `<a href="${esc(x.source.url)}">${esc(x.source.name)}</a>` : esc(x.source.name)} (${esc(x.source.license || '')})</div>` : `<div class="src">${t().original}</div>`;
  return `<main class="wrap">${head}${player}${body}${src}<section class="qs">${qs}${sum}</section></main>`;
}
const playI = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>';
const pauseI = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
function accButtons() { return ACC.map(([, k]) => `<button data-acc="${k}" class="${S.accent === k ? 'on' : ''}" ${voices.length && !hasAcc(k) ? 'disabled' : ''}>${t().accent[k]}</button>`).join(''); }
function refreshAccents() { const a = document.getElementById('acc'); if (a) a.innerHTML = accButtons(); }

function playFrom(i) {
  const x = CUR.task; if (!SY) return;
  SY.cancel(); CUR.playing = true; CUR.line = i; updPlayer();
  const go = k => {
    if (!CUR.playing || CUR.task !== x) return;
    if (k >= x.lines.length) { CUR.playing = false; CUR.line = 0; CUR.plays++; updPlayer(); touch(); return; }
    CUR.line = k; updPlayer();
    const ss = splitS(x.lines[k].t).map(z => z.trim()).filter(Boolean);
    ss.forEach((z, j) => {
      const u = utter(z, x.lines[k].s);
      if (j === ss.length - 1) u.onend = () => setTimeout(() => go(k + 1), 450);
      u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') { CUR.playing = false; updPlayer(); } };
      SY.speak(u);
    });
  };
  go(i);
}
function stopPlay() { CUR.playing = false; if (SY) SY.cancel(); updPlayer(); }
function updPlayer() {
  const x = CUR && CUR.task; if (!x || x.skill !== 'listening') return;
  const p = document.getElementById('play'), b = document.getElementById('pbar'), n = document.getElementById('plays'), ps = document.getElementById('pass');
  if (p) p.innerHTML = CUR.playing ? pauseI : playI;
  if (b) b.style.width = Math.round((CUR.playing ? CUR.line + 1 : CUR.line) / x.lines.length * 100) + '%';
  if (n) n.textContent = t().listenN(CUR.plays);
  if (ps) ps.textContent = CUR.plays < 1 ? t().pass1 : t().pass2;
}
let readingAll = false;
function readAll() {
  const x = CUR.task, btn = document.getElementById('readall');
  if (!SY) return;
  if (readingAll) { SY.cancel(); readingAll = false; if (btn) btn.innerHTML = `${ic('spk', 18)} ${t().listen}`; return; }
  SY.cancel(); readingAll = true; if (btn) btn.innerHTML = `${ic('spk', 18)} ${t().stop}`;
  const parts = x.text.flatMap(splitS).map(z => z.trim()).filter(Boolean); let k = 0;
  const go = () => {
    if (!readingAll || CUR.task !== x) return;
    if (k >= parts.length) { readingAll = false; const b = document.getElementById('readall'); if (b) b.innerHTML = `${ic('spk', 18)} ${t().listen}`; return; }
    const u = utter(parts[k++], 'A'); u.onend = go; u.onerror = () => { readingAll = false; }; SY.speak(u);
  };
  go();
}
function writeAns(qi) {
  const inp = document.getElementById('wa' + qi); if (!inp || !inp.value.trim()) return;
  const q = CUR.task.questions[qi];
  answer(qi, { text: inp.value.trim(), ok: checkWrite(q, inp.value) });
}
function answer(qi, oi) {
  const x = CUR.task; if (CUR.answers[qi] !== undefined) return;
  CUR.answers[qi] = oi;
  const q = x.questions[qi];
  if (Object.keys(CUR.answers).length === x.questions.length) {
    const focus = {};
    x.questions.forEach((qq, i) => { const f = qq.focus; focus[f] = focus[f] || [0, 0]; focus[f][1]++; if (isRight(qq, CUR.answers[i])) focus[f][0]++; });
    const score = x.questions.filter((qq, i) => isRight(qq, CUR.answers[i])).length;
    const first = !S.results[x.id];
    S.results[x.id] = { score, total: x.questions.length, focus, at: today() };
    if (first) addPts((x.questions.reduce((a, qq, i) => a + (isRight(qq, CUR.answers[i]) ? (qq.type === 'write' ? 15 : 10) : 0), 0) + 20) * (LVM[x.level] || 1));
    touch(); stopPlay();
  }
  const y = window.scrollY; render(); window.scrollTo(0, y);
  if (q.evidence && (x.skill === 'reading' || Object.keys(CUR.answers).length === x.questions.length)) {
    const sents = allSent(x), ev = q.evidence.toLowerCase();
    const si = sents.findIndex(s => s.toLowerCase().includes(ev.slice(0, 40)));
    if (si >= 0) { const el = app.querySelector(`.s[data-s="${si}"]`); if (el) el.classList.add('ev'); }
  }
}

/* ---------- word sheet ---------- */
function sentenceWith(w) {
  const re = new RegExp(`\\b${w.replace(/[^a-z'-]/g, '')}`, 'i');
  return (allSent(CUR.task).find(s => re.test(s)) || '').trim();
}
function openWord(w) {
  const g = CUR.gl[w], v = S.vocab[w];
  const sent = sentenceWith(w);
  sheet.innerHTML = `<div class="bar"><div><div class="wd">${esc(g ? g.word : w)}</div><div class="mute">${esc(g && g.ipa || '')}${g && g.pos ? ' · ' + esc(g.pos) : ''}</div></div><button class="spk" id="say" aria-label="Play">${ic('spk', 20)}</button></div>
    ${g || v ? `<div><b>${t().translation}:</b> ${esc((v && v.kk) || g.kk)}</div>${(g && g.example) || (v && v.example) ? `<div class="ex">${esc((g && g.example) || v.example)}</div>` : ''}`
      : `<label class="mute" for="mytr">${t().noGloss}</label><input id="mytr" placeholder="${t().yourTr}" autocomplete="off">`}
    ${sent ? `<div class="mute">${t().inText}: «${esc(sent)}»</div>` : ''}
    <div class="btns">${v ? `<button class="btn alt" id="unadd">${t().remove}</button>` : `<button class="btn" id="addw">${t().add}</button>`}<button class="btn alt" id="shut">${t().close}</button></div>`;
  sheet.hidden = false; sheet.dataset.w = w;
}
function addWord(w) {
  const g = CUR.gl[w]; const my = document.getElementById('mytr');
  const kk = g ? g.kk : (my && my.value.trim());
  if (!kk) { if (my) my.focus(); return; }
  S.vocab[w] = { word: g ? g.word : w, kk, ipa: g && g.ipa || '', example: g && g.example || sentenceWith(w), sent: sentenceWith(w), src: CUR.task.id, srcTitle: CUR.task.title, step: 0, due: today(), added: today() };
  save(); sheet.hidden = true; markWords();
}
function markWords() { app.querySelectorAll('.w').forEach(e => e.classList.toggle('m', !!S.vocab[e.dataset.w])); }

/* ---------- vocab ---------- */
function vocabView() {
  const all = Object.values(S.vocab).sort((a, b) => a.due < b.due ? -1 : 1), due = dueWords().length;
  return `<main class="wrap"><div class="head" style="border:0;margin:0"><div class="t"><b style="font:800 26px Manrope,sans-serif">${t().myWords}</b></div></div>
    <section class="sec">${due ? `<a class="item rev" href="#review"><div class="ic v">${ic('voc')}</div><div class="t"><b>${t().reviewN(due)}</b><span>${t().due}</span></div><span class="go">${t().review}</span></a>` : `<p class="mute">${t().noReview}</p>`}</section>
    <section class="sec">${all.length ? `<div class="vlist">${all.map(v => `<div class="vrow"><span><b>${esc(v.word)}</b></span><span>${esc(v.kk)}</span></div>`).join('')}</div>` : `<p class="mute">${t().empty}</p>`}</section></main>`;
}
let R = null; // review session {queue, mode, shown, typed, ok}
function review() {
  if (!R) R = { queue: dueWords().map(v => v.word.toLowerCase()), mode: 'card', shown: false, typed: null };
  const modes = Object.keys(t().modes).map(m => `<button class="chip ${R.mode === m ? 'on' : ''}" data-mode="${m}">${t().modes[m]}</button>`).join('');
  const head = `<div class="head"><a class="back" href="#vocab" aria-label="${t().vocab}">${ic('back')}</a><div class="t"><b>${t().review}</b></div><span class="mute">${R.queue.length}</span></div>`;
  if (!R.queue.length) { return `<main class="wrap">${head}<div class="card"><div class="big2">✓</div><div>${t().sessionDone}</div><a class="btn" style="display:flex;align-items:center;text-decoration:none" href="#home">${t().home}</a></div></main>`; }
  const k = R.queue[0], v = S.vocab[k];
  if (!v) { R.queue.shift(); return review(); }
  const blank = (v.example || '').replace(new RegExp(`\\b${k.replace(/[^a-z'-]/g, '')}\\w*`, 'ig'), '_____');
  let front;
  if (R.mode === 'card') front = `<div class="big">${esc(v.word)}</div><div class="mute">${esc(v.ipa)}</div>`;
  else if (R.mode === 'rev') front = `<div class="big" style="font-size:28px">${esc(v.kk)}</div><div class="mute">${t().typeEn}</div>`;
  else if (R.mode === 'gap') front = `<div class="ex" style="font-size:17px">${esc(blank || v.kk)}</div><div class="mute">${esc(v.kk)}</div>`;
  else front = `<button class="spk" id="sayw" style="width:72px;height:72px" aria-label="Play">${ic('spk', 30)}</button><div class="mute">${t().typeEn}</div>`;
  const typing = R.mode !== 'card';
  const back = R.shown ? `<div style="width:100%;height:1px;background:var(--line)"></div>${typing ? `<div class="exp ${R.ok ? '' : 'no'}">${R.ok ? t().correct : t().wrong} ${t().answer}: <b>${esc(v.word)}</b></div>` : ''}<div style="font-size:20px;font-weight:600">${esc(v.kk)}</div>${v.example ? `<div class="ex">${esc(v.example)}</div>` : ''}<div class="mute">«${esc(v.srcTitle || '')}» ${t().fromT}</div>` : '';
  const act = R.shown
    ? `<div class="mute" style="text-align:center">${t().how}</div><div class="rate"><button class="r0" data-rate="0">${t().r0}<small>${t().tom}</small></button><button class="r1" data-rate="1">${t().r1}<small>${t().inD(STEPS[v.step] || 1)}</small></button><button class="r2" data-rate="2">${t().r2}<small>${t().inD(STEPS[Math.min(v.step + 1, 5)])}</small></button></div>`
    : typing ? `<input class="ans" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t().typeEn}"><button class="btn" id="chk">${t().check}</button>` : `<button class="btn" id="reveal">${t().show}</button>`;
  return `<main class="wrap">${head}<section class="sec"><div class="chips">${modes}</div><div class="card">${front}${back}</div>${act}</section></main>`;
}
function rate(r) {
  const k = R.queue.shift(), v = S.vocab[k];
  if (r === 0) { v.step = 0; v.due = plus(1); R.queue.push(k); }
  else if (r === 1) v.due = plus(STEPS[v.step] || 1);
  else { v.step = Math.min(v.step + 1, 5); v.due = plus(STEPS[v.step]); if (S.rev[0] !== today()) S.rev = [today(), 0]; if (S.rev[1] < 60) { S.rev[1] += 3; addPts(3); } }
  R.queue = R.queue.filter((q, i, a) => a.indexOf(q) === i);
  R.shown = false; R.ok = null; touch(); render();
}

/* ---------- progress ---------- */
function focusStats() {
  const acc = {}; Object.values(S.results).forEach(r => Object.entries(r.focus || {}).forEach(([f, [c, n]]) => { acc[f] = acc[f] || [0, 0]; acc[f][0] += c; acc[f][1] += n; }));
  return FOCI.filter(f => acc[f]).map(f => ({ f, n: acc[f][1], p: Math.round(acc[f][0] / acc[f][1] * 100) }));
}
function progress() {
  const res = Object.values(S.results), c = res.reduce((a, r) => a + r.score, 0), n = res.reduce((a, r) => a + r.total, 0);
  const fs = focusStats();
  return `<main class="wrap"><div class="head" style="border:0;margin:0"><div class="t"><b style="font:800 26px Manrope,sans-serif">${t().progress}</b></div></div>
    ${fbBox(false)}
    <section class="sec"><div class="stats" style="color:var(--ink)">${[[res.length, t().tasksDone], [n ? Math.round(c / n * 100) + '%' : '—', t().acc], [streak(), t().streak]].map(([a, b]) => `<div style="background:var(--soft)"><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>
    <section class="sec"><h2>${t().byLevel}</h2>${levelRows()}</section>
    <section class="sec"><h2>${t().byType}</h2><div class="rows">${fs.length ? fs.map(f => `<div class="row"><span style="width:150px;font-weight:500">${esc(t().focus[f.f])}</span><div class="track"><i style="width:${f.p}%;background:${f.p < 60 ? 'var(--bad)' : f.p < 80 ? '#d97706' : 'var(--ok)'}"></i></div><span>${f.p}%</span></div>`).join('') : '<span class="mute">—</span>'}</div></section>
    <section class="sec"><h2>${t().settings}</h2>
      <label class="mute" for="slevel">${t().myLevel}</label><select id="slevel">${LV.map(l => `<option ${S.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label class="mute" for="srate">${t().speed}</label><select id="srate">${[0.7, 0.8, 0.9, 1, 1.1].map(r => `<option value="${r}" ${S.rate === r ? 'selected' : ''}>${r}×</option>`).join('')}</select>
      <label class="mute" for="sacc">${t().voice}</label><select id="sacc">${ACC.map(([, k]) => `<option value="${k}" ${S.accent === k ? 'selected' : ''}>${t().accent[k]}</option>`).join('')}</select>
      ${['vM', 'vF'].map(k => `<label class="mute" for="s${k}">${t()[k === 'vM' ? 'voiceM' : 'voiceF']}</label><div class="wr"><select id="s${k}"><option value="">${t().auto}</option>${voices.slice().sort((x, y) => (vgen(y) === k[1].toLowerCase()) - (vgen(x) === k[1].toLowerCase()) || vscore(y) - vscore(x)).map(v => `<option value="${esc(v.name)}" ${S[k] === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})${vgen(v) ? ' · ' + (vgen(v) === 'm' ? '♂' : '♀') : ''}</option>`).join('')}</select><button class="btn alt" data-vt="${k}">${t().test}</button></div>`).join('')}
      <p class="mute" style="font-size:13px">${t().voiceTip}</p>
      <div class="chips"><button class="chip ${S.lang === 'kk' ? 'on' : ''}" data-lang="kk">Қазақша</button><button class="chip ${S.lang === 'en' ? 'on' : ''}" data-lang="en">English</button></div>
    </section>
    <section class="sec"><h2>${t().backup}</h2><p class="note" style="margin:0">${t().backupNote}</p>
      <textarea id="bk" aria-label="${t().backup}">${esc(JSON.stringify(S))}</textarea>
      <div class="btns"><button class="btn" id="bcopy">${t().copy}</button><button class="btn alt" id="bload">${t().load}</button></div><span class="note" id="bmsg"></span>
    </section></main>`;
}

/* ---------- router ---------- */
function render() {
  document.documentElement.lang = S.lang;
  const h = location.hash.slice(1) || 'home';
  if (!h.startsWith('t-')) { if (CUR && CUR.playing) stopPlay(); }
  if (h !== 'review') R = null;
  sheet.hidden = true;
  let html, cur = h;
  if (h.startsWith('t-')) { html = task(h.slice(2)); cur = (byId(h.slice(2)) || {}).skill; }
  else if (h === 'reading' || h === 'listening') html = list(h);
  else if (h === 'vocab') html = vocabView();
  else if (h === 'review') { html = review(); cur = 'vocab'; }
  else if (h === 'progress') html = progress();
  else if (h === 'leaders' && (window.claude || FBON)) { html = leaders(); cur = 'home'; }
  else if (h === 'tests') html = testsView();
  else if (h.startsWith('x-')) { html = testView(h.slice(2)); cur = 'tests'; }
  else { html = home(); cur = 'home'; }
  app.innerHTML = html; drawNav(cur);
}
let lastHash = location.hash;
window.addEventListener('hashchange', () => {
  const h = location.hash;
  if (!h.startsWith('#t-') || h !== lastHash) { if (SY) SY.cancel(); readingAll = false; }
  if (h !== lastHash && h.startsWith('#t-')) CUR = null;
  if (h !== lastHash && (h === '#reading' || h === '#listening')) F.topic = 'all';
  lastHash = h; render(); window.scrollTo(0, 0);
});

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('button, .w');
  if (!el) { if (!sheet.hidden && !e.target.closest('.sheet')) sheet.hidden = true; return; }
  const d = el.dataset;
  if (d.lang) { S.lang = d.lang; save(); render(); return; }
  if (el.classList.contains('w')) { openWord(d.w); return; }
  if (d.flv) { F.level = d.flv; F.topic = 'all'; render(); return; }
  if (d.q !== undefined && d.o !== undefined) { answer(+d.q, +d.o); return; }
  if (d.wchk !== undefined) { writeAns(+d.wchk); return; }
  if (d.btab) { BOARD.tab = d.btab; render(); return; }
  if (d.tq !== undefined && d.to !== undefined) { if (S.tRun && !S.tRun.done) { document.querySelectorAll('.tin').forEach(i => { S.tRun.ans[i.dataset.tk] = i.value; }); S.tRun.ans[d.tq] = +d.to; save(); const y = window.scrollY; render(); window.scrollTo(0, y); } return; }
  if (d.vt) { if (SY) { SY.cancel(); const g = d.vt === 'vM' ? 'm' : 'f'; const v = byName(S[d.vt]) || voices.filter(z => vgen(z) === g).sort((a, b) => vscore(b) - vscore(a))[0]; const u = new SpeechSynthesisUtterance('Hello! This is how I sound when I read a text for you.'); if (v) { u.voice = v; u.lang = v.lang; } else u.pitch = g === 'm' ? 0.8 : 1.2; u.rate = S.rate; SY.speak(u); } return; }
  if (d.acc) { S.accent = d.acc; save(); refreshAccents(); if (CUR && CUR.playing) playFrom(CUR.line); return; }
  if (d.mode) { R.mode = d.mode; R.shown = false; render(); return; }
  if (d.rate !== undefined) { rate(+d.rate); return; }
  switch (el.id) {
    case 'play': CUR.playing ? stopPlay() : playFrom(CUR.line); break;
    case 'prev': playFrom(Math.max(0, CUR.line - 1)); break;
    case 'rate': { const r = [0.7, 0.8, 0.9, 1, 1.1]; S.rate = r[(r.indexOf(S.rate) + 1) % r.length] || 0.9; save(); el.textContent = S.rate + '×'; break; }
    case 'readall': readAll(); break;
    case 'tstart': tStartRun(location.hash.slice(3)); break;
    case 'tsubmit': if (!tConfirm) { tConfirm = true; const m = document.getElementById('tsure'); if (m) m.textContent = t().tSure; } else tFinish(false); break;
    case 'tretry': S.tRun = null; save(); render(); break;
    case 'fbin': { if (!window.FB) { toast(t().fbWait); break; } el.disabled = true; window.FB.signIn().catch(err => { console.warn(err); if (!err || err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') toast(t().fbErr); }).finally(() => { el.disabled = false; }); break; }
    case 'fbout': { if (window.FB) { cloudPush(true); window.FB.signOut(); } break; }
    case 'bjoin': { const n = (document.getElementById('nick').value || '').trim().slice(0, 24); if (!n) break; S.nick = n; S.board = true; save(); BOARD.denied = false; syncBoard(); render(); break; }
    case 'bleave': { S.board = false; save(); if (DB && UID) DB.doc('leaderboard/' + UID).delete().catch(() => {}); render(); break; }
    case 'again': CUR.answers = {}; render(); break;
    case 'say': sayWord(sheet.dataset.w); break;
    case 'addw': addWord(sheet.dataset.w); break;
    case 'unadd': delete S.vocab[sheet.dataset.w]; save(); sheet.hidden = true; markWords(); break;
    case 'shut': sheet.hidden = true; break;
    case 'reveal': R.shown = true; render(); break;
    case 'sayw': sayWord(S.vocab[R.queue[0]].word); break;
    case 'chk': { const a = document.getElementById('ans'); const v = S.vocab[R.queue[0]]; R.ok = a.value.trim().toLowerCase() === v.word.toLowerCase(); R.shown = true; render(); break; }
    case 'bcopy': { const ta = document.getElementById('bk'); ta.select(); const m = document.getElementById('bmsg'); (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => { m.textContent = t().copied; }).catch(() => { m.textContent = ''; }); break; }
    case 'bload': { const m = document.getElementById('bmsg'); try { const o = JSON.parse(document.getElementById('bk').value); if (!o || typeof o !== 'object' || !o.results) throw 0; S = Object.assign(def(), o); save(); render(); } catch (er) { m.textContent = t().badData; } break; }
  }
});
document.addEventListener('change', e => {
  const id = e.target.id, v = e.target.value;
  if (id === 'ftopic') { F.topic = v; render(); }
  if (e.target.classList.contains('tin') && S.tRun && !S.tRun.done) { S.tRun.ans[e.target.dataset.tk] = e.target.value; save(); }
  if (id === 'slevel') { S.level = v; F.level = null; save(); }
  if (id === 'srate') { S.rate = +v; save(); }
  if (id === 'sacc') { S.accent = v; save(); }
  if (id === 'svM' || id === 'svF') { S[id.slice(1)] = v; save(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'ans') document.getElementById('chk').click();
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.wq !== undefined) writeAns(+e.target.dataset.wq);
  if (e.key === 'Enter' && e.target.id === 'mytr') addWord(sheet.dataset.w);
  if (e.key === 'Escape') sheet.hidden = true;
  if (e.key === 'Enter' && e.target.id === 'nick') document.getElementById('bjoin').click();
});

/* ---------- boot ---------- */
fetch('data/manifest.json').then(r => r.json()).catch(() => ({ files: [] })).then(m => Promise.all((m.files || []).map(f => fetch('data/' + f).then(r => r.ok ? r.json() : []).catch(() => []))))
  .then(arr => { fetch('data/tests.json').then(r => r.ok ? r.json() : []).catch(() => []).then(ts => { TESTS = ts; if (S.tRun && !S.tRun.done) tLoop(); if (/^#(tests|x-)/.test(location.hash)) render(); }); TASKS = arr.flat().filter(x => x.skill === 'reading' && LV.includes(x.level)); TASKS.forEach(x => { if (x.text) x.words = x.text.join(' ').split(/\s+/).length; }); render(); });
}

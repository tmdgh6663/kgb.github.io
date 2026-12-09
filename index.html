<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KGB WORKOUT — 농구팀 운동 기록 & 출석 트래커</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js"></script>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;color:#f8fafc;font:14px/1.5 -apple-system,"Pretendard","Noto Sans KR",sans-serif;background:radial-gradient(circle at top,#162347,#0b132b 55%,#070c1b)}
.hidden{display:none!important}
.wrap{max-width:1000px;margin:0 auto;padding:16px}
.card{background:rgba(18,29,61,.92);border:1px solid rgba(255,255,255,.09);border-radius:16px;padding:16px;margin-bottom:14px}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.between{justify-content:space-between}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.g4{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:14px}
h2{margin:0;font-size:20px}h3{margin:0 0 10px;font-size:16px}
small,.mu{color:#94a3b8;font-size:12px}
label{display:block;font-size:12px;color:#cbd5e1;margin:12px 0 4px}
.inp{width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:#0f1a38;color:#fff;font:inherit}
.btn{border:0;border-radius:12px;padding:12px;font:inherit;font-weight:700;color:#fff;cursor:pointer;width:100%;background:linear-gradient(135deg,#ff7b1c,#ff5500)}
.btn:disabled{opacity:.6}.btn.sm{width:auto;padding:6px 12px;font-size:12px}
.btn.alt{background:#fff;color:#0f172a}.btn.ghost{background:#1e293b;color:#cbd5e1}
.hdr{position:sticky;top:0;z-index:30;background:rgba(11,19,43,.92);backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.1)}
.logo{font-size:17px;font-weight:900}.logo small{color:#ff8a3d;margin-left:4px}
.tab,.tb,.pb{border:1px solid rgba(255,255,255,.12);background:#0f1a38;color:#cbd5e1;border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;font-size:13px;cursor:pointer}
.tab.on,.tb.on,.pb.on{background:#ff6b00;border-color:#ff6b00;color:#fff}
.badge{background:#0f1a38;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:5px 10px;font-weight:700}
.num{background:rgba(255,107,0,.2);color:#ffb27a;border-radius:8px;padding:1px 7px;font-weight:900;font-size:12px}
.chip{background:#1e293b;color:#fcd34d;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700}
.note{white-space:pre-line;margin:10px 0;word-break:break-word}
.ph{width:100%;height:230px;object-fit:cover;border-radius:12px;cursor:zoom-in;display:block;margin-bottom:10px}
.cheer{border:0;border-radius:10px;padding:6px 12px;background:#1e293b;color:#cbd5e1;font-weight:700;cursor:pointer}.cheer.on{background:#ff6b00;color:#fff}
.lnk{border:0;background:none;color:#94a3b8;cursor:pointer;font-size:12px}
.cm{background:rgba(2,6,23,.45);border-radius:12px;padding:10px;margin-top:10px;font-size:13px}.cm form{margin-top:8px;flex-wrap:nowrap}
.err{border-color:#f43f5e;background:rgba(76,5,25,.8);color:#fecdd3;font-size:13px}
.hl{border-color:#ff6b00!important;box-shadow:0 0 0 3px rgba(255,107,0,.45)}
.empty{text-align:center;color:#94a3b8;padding:36px 16px}
.ch{height:240px;position:relative}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:13px}
th,td{padding:8px 6px;text-align:left;border-bottom:1px solid rgba(255,255,255,.07);white-space:nowrap}th{color:#94a3b8;font-weight:600}
.gate{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px}.gate .card{width:100%;max-width:420px;padding:26px}
.mod{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px}
.mod img{max-width:100%;max-height:88vh;border-radius:14px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tbs{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px}
.drop{display:block;border:2px dashed rgba(255,255,255,.2);border-radius:14px;padding:16px;text-align:center;cursor:pointer;color:#cbd5e1}
.drop img{max-height:200px;max-width:100%;border-radius:10px}
</style>
</head>
<body>

<!-- 로그인 / 온보딩 -->
<div id="gate" class="gate"><div class="card">
  <div style="text-align:center">
    <div class="logo" style="font-size:28px">KGB <small>WORKOUT</small></div>
    <p class="mu">Google 계정으로 로그인하고 팀 운동과 개인 훈련을 공유하세요.</p>
  </div>
  <div id="g-check" class="empty">로그인 상태를 확인하고 있어요...</div>
  <div id="g-login" class="hidden">
    <div id="inapp" class="card err hidden">카카오톡 등 앱 안의 브라우저에서는 구글 로그인이 막힐 수 있어요. 오른쪽 위 메뉴에서 "다른 브라우저로 열기"를 눌러 Safari나 Chrome으로 열어 주세요.</div>
    <button class="btn alt" data-act="login">Google 계정으로 로그인</button>
    <button class="btn ghost" style="margin-top:8px" data-act="redirect">로그인이 안 되면: 리다이렉트 방식으로 시도</button>
  </div>
  <div id="g-onboard" class="hidden">
    <div class="row between" style="margin-bottom:8px"><small>연결됨: <span id="g-email"></span></small><button class="lnk" data-act="logout">다른 계정</button></div>
    <h3>KGB 로스터 프로필 등록</h3>
    <form id="ob-form">
      <label>이름 *</label><input id="ob-name" class="inp" required maxlength="20" placeholder="예: 홍길동">
      <div class="two"><div><label>등번호 *</label><input id="ob-number" type="number" min="0" max="99" class="inp" required placeholder="11"></div>
      <div><label>포지션 *</label><select id="ob-pos" class="inp"><option value="PG">PG</option><option value="SG">SG</option><option value="SF">SF</option><option value="PF">PF</option><option value="C">C</option></select></div></div>
      <button id="ob-btn" class="btn" style="margin-top:14px">로스터 합류 및 시작하기</button>
    </form>
  </div>
  <div id="g-err" class="card err hidden" style="margin:14px 0 0"></div>
</div></div>

<!-- 메인 앱 -->
<div id="app" class="hidden">
  <header class="hdr"><div class="wrap row between" style="padding:10px 16px">
    <div class="logo">KGB<small>WORKOUT</small></div>
    <nav class="row">
      <button class="tab" data-act="tab" data-v="feed">팀 피드</button>
      <button class="tab" data-act="tab" data-v="records">팀 운동 기록</button>
      <button class="tab" data-act="tab" data-v="certify">운동 인증하기</button>
    </nav>
    <div class="row"><span class="badge"><span id="u-num" style="color:#ff8a3d"></span> <span id="u-name"></span></span><button class="btn sm ghost" data-act="logout">로그아웃</button></div>
  </div></header>

  <main class="wrap">
    <div id="err" class="card err hidden"></div>

    <section id="v-feed">
      <div class="row between" style="margin-bottom:12px">
        <div><h2>팀 피드</h2><small>팀원들의 실시간 운동 인증</small></div>
        <div class="row">
          <select id="f-type" class="inp" style="width:auto"><option value="ALL">전체 종류</option><option>농구</option><option>헬스</option><option>러닝</option><option>팀운동</option><option>기타</option></select>
          <select id="f-member" class="inp" style="width:auto"></select>
        </div>
      </div>
      <div id="feed" class="grid"></div>
    </section>

    <section id="v-records" class="hidden">
      <h2>팀 운동 기록</h2><small>팀운동 출석률과 전체 팀원의 운동 현황</small>
      <div id="mvp" class="g4" style="margin-top:12px"></div>
      <div class="card">
        <div class="row between"><h3>기간 선택</h3><div id="p-btn" class="row"></div></div>
      </div>
      <div class="card"><h3>전체 운동 현황 (개인 운동 + 팀운동)</h3>
        <div class="ch"><canvas id="c-overall"></canvas></div>
        <div class="tw" style="margin-top:10px"><table><thead><tr><th>순위</th><th>팀원</th><th>운동 횟수</th><th>총 시간</th><th>종류별</th></tr></thead><tbody id="o-body"></tbody></table></div>
      </div>
      <div class="card"><h3>팀운동 참석률 순위</h3>
        <div class="ch"><canvas id="c-period"></canvas></div>
        <div class="tw" style="margin-top:10px"><table><thead><tr><th>순위</th><th>팀원</th><th>출석</th><th>참석률</th></tr></thead><tbody id="p-body"></tbody></table></div>
      </div>
      <div class="card">
        <div class="row between"><div><h3 style="margin:0">월간 팀운동 참석률</h3><small id="mo-info"></small></div><select id="mo-sel" class="inp" style="width:auto"></select></div>
        <div class="ch" style="margin-top:10px"><canvas id="c-month"></canvas></div>
      </div>
      <div class="card"><h3>날짜별 팀운동 출석표</h3><div id="matrix" class="tw"></div></div>
    </section>

    <section id="v-certify" class="hidden" style="max-width:640px;margin:0 auto">
      <div class="card">
        <h2>운동 인증하기</h2><small>인증샷은 선택이에요</small>
        <form id="wo-form">
          <div class="two">
            <div><label>운동일 *</label><input id="wo-date" type="date" class="inp" required></div>
            <div><label>운동 시간(분) *</label><input id="wo-duration" type="number" min="5" max="600" value="60" class="inp" required></div>
          </div>
          <div class="row" style="margin-top:6px"><button type="button" class="pb" data-act="dur" data-v="30">30분</button><button type="button" class="pb" data-act="dur" data-v="60">60분</button><button type="button" class="pb" data-act="dur" data-v="120">120분</button></div>
          <label>운동 종류 *</label><div id="wo-type" class="tbs"></div>
          <label>세부 운동 내용 *</label><textarea id="wo-note" rows="3" maxlength="500" class="inp" required placeholder="예: 3점슛 100개, 전술 연습, 하체 웨이트"></textarea>
          <label>인증샷 (선택) <button type="button" id="ph-clear" class="lnk hidden" data-act="clearPhoto">사진 제거</button></label>
          <label class="drop" for="wo-photo"><img id="ph-prev" class="hidden" alt="미리보기"><span id="ph-hint">사진 촬영 또는 갤러리에서 선택</span></label>
          <input id="wo-photo" type="file" accept="image/*" class="hidden">
          <button id="wo-btn" class="btn" style="margin-top:16px">등록하기</button>
        </form>
      </div>
    </section>
  </main>
</div>

<div id="ok" class="mod hidden"><div class="card" style="max-width:340px;text-align:center">
  <div style="font-size:34px">✅</div><h3>운동 인증 등록 완료!</h3><p id="ok-sum" class="mu"></p>
  <button class="btn" data-act="goPost">팀 피드에서 확인하기</button>
</div></div>
<div id="pm" class="mod hidden" data-act="closePhoto"><img id="pm-img" alt="확대 인증샷"></div>

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, browserLocalPersistence, setPersistence, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, setDoc, deleteDoc, updateDoc, onSnapshot, arrayUnion, arrayRemove } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCM1WvxV9eoFfevowhbvmBKsO0q_3t7Drg",
  authDomain: "kgb-66349.firebaseapp.com",
  projectId: "kgb-66349",
  storageBucket: "kgb-66349.firebasestorage.app",
  messagingSenderId: "1055270765218",
  appId: "1:1055270765218:web:dc8df6bb60771a3ea14dfb",
  measurementId: "G-ZN9KGTWWD5"
};
const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp), db = getFirestore(fbApp);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const TYPES = [["농구","🏀"],["헬스","🏋️"],["러닝","🏃"],["팀운동","🏆"],["기타","⚡"]];
const COLORS = {"농구":"#ff6b00","헬스":"#3b82f6","러닝":"#22c55e","팀운동":"#f5c518","기타":"#94a3b8"};
const PERIODS = [["1M","최근 1달",1],["3M","최근 3달",3],["6M","최근 6달",6],["1Y","최근 1년",12]];
const state = { user:null, me:null, members:[], workouts:[], unsubs:[], type:"농구", photo:"", tab:"feed", period:"1M", lastId:null, timer:null };
const charts = {};

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = v => Number.isFinite(+v) ? +v : 0;
const uidOf = m => m ? (m.uid || m.id) : "";
const safePhoto = u => typeof u === "string" && u.startsWith("data:image/") ? u : "";
const ymd = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = () => ymd(new Date());
const cutoff = m => { const d = new Date(); d.setMonth(d.getMonth() - m); return ymd(d); };
const withTimeout = (p, ms, fb) => Promise.race([p, new Promise(r => setTimeout(() => r(fb), ms))]);
const showErr = t => { $("err").textContent = t; $("err").classList.remove("hidden"); };
const hideErr = () => $("err").classList.add("hidden");

/* ---------- 화면 전환 ---------- */
function gate(mode, msg = "") {
  $("gate").classList.remove("hidden"); $("app").classList.add("hidden");
  ["check","login","onboard"].forEach(m => $("g-" + m).classList.toggle("hidden", m !== mode));
  $("g-err").textContent = msg; $("g-err").classList.toggle("hidden", !msg);
}
function enterApp(member) {
  state.me = member;
  $("gate").classList.add("hidden"); $("app").classList.remove("hidden");
  $("u-num").textContent = "#" + member.number; $("u-name").textContent = member.name;
  switchTab(state.tab);
}
function switchTab(t) {
  state.tab = t;
  ["feed","records","certify"].forEach(v => $("v-" + v).classList.toggle("hidden", v !== t));
  document.querySelectorAll('[data-act="tab"]').forEach(b => b.classList.toggle("on", b.dataset.v === t));
  renderAll();
}
function renderAll() {
  if (!state.me) return;
  if (state.tab === "feed") renderFeed(); else if (state.tab === "records") renderRecords();
}

/* ---------- 인증 ---------- */
async function login() {
  try { await setPersistence(auth, browserLocalPersistence); await signInWithPopup(auth, provider); }
  catch (e) {
    const c = e.code || "unknown";
    if (c === "auth/unauthorized-domain") gate("login", `현재 도메인(${location.hostname})이 Firebase 승인 도메인에 없어요. Firebase 콘솔 → Authentication → 설정 → 승인된 도메인에 추가해 주세요.`);
    else if (c === "auth/popup-blocked") redirectLogin();
    else if (c !== "auth/popup-closed-by-user" && c !== "auth/cancelled-popup-request") gate("login", `Google 로그인 오류 (${c})`);
  }
}
async function redirectLogin() {
  try { await setPersistence(auth, browserLocalPersistence); await signInWithRedirect(auth, provider); }
  catch (e) { gate("login", `리다이렉트 로그인 오류 (${e.code || "unknown"})`); }
}
async function resolveUser(u) {
  if (!u) { state.user = null; state.me = null; unsubscribe(); gate("login"); return; }
  state.user = u;
  subscribe();                                   // 로그인 이후에 DB 구독 시작
  let snap;
  try { snap = await withTimeout(getDoc(doc(db, "kgb_members", u.uid)), 8000, "T"); }
  catch (e) { gate("login", `프로필을 불러오지 못했어요 (${e.code || e.message}). Firestore 보안 규칙을 확인해 주세요.`); return; }
  if (snap === "T") { gate("login", "네트워크가 느려 프로필을 불러오지 못했어요. 새로고침 후 다시 시도해 주세요."); return; }
  if (snap.exists()) enterApp({ id: snap.id, ...snap.data() });
  else { $("g-email").textContent = u.email || u.displayName || ""; gate("onboard"); }
}
async function onboard(e) {
  e.preventDefault();
  const b = $("ob-btn"); b.disabled = true;
  const m = { uid: state.user.uid, email: state.user.email || "", name: $("ob-name").value.trim(), number: num($("ob-number").value), position: $("ob-pos").value, createdAt: Date.now() };
  try {
    const r = await withTimeout(setDoc(doc(db, "kgb_members", m.uid), m), 8000, "T");
    if (r === "T") throw { message: "네트워크가 느려요. 잠시 후 다시 시도해 주세요." };
    enterApp({ id: m.uid, ...m });
  } catch (err) { gate("onboard", "프로필 저장 실패: " + (err.code || err.message)); }
  finally { b.disabled = false; }
}

/* ---------- Firestore 구독 ---------- */
function subscribe() {
  if (state.unsubs.length) return;
  const bad = e => showErr(`데이터를 불러오지 못했어요 (${e.code || e.message}). Firestore 보안 규칙을 확인해 주세요.`);
  state.unsubs = [
    onSnapshot(collection(db, "kgb_members"), s => {
      state.members = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.number ?? 999) - (b.number ?? 999));
      hideErr(); renderAll();
    }, bad),
    onSnapshot(collection(db, "kgb_workouts"), s => {
      state.workouts = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      hideErr(); renderAll();
    }, bad)
  ];
}
function unsubscribe() { state.unsubs.forEach(f => f()); state.unsubs = []; state.members = []; state.workouts = []; }

/* ---------- 인증 작성 ---------- */
function selType(t) {
  state.type = t;
  document.querySelectorAll('[data-act="type"]').forEach(b => b.classList.toggle("on", b.dataset.v === t));
}
function compress(file, maxW = 800, q = 0.68) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, maxW / img.width), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", q));
      };
      img.onerror = rej; img.src = e.target.result;
    };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
function clearPhoto() {
  state.photo = ""; $("wo-photo").value = "";
  $("ph-prev").classList.add("hidden"); $("ph-hint").classList.remove("hidden"); $("ph-clear").classList.add("hidden");
}
async function pickPhoto(e) {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  try {
    const d = await withTimeout(compress(f), 5000, "");
    if (!d) return showErr("사진을 처리하지 못했어요. 다른 사진으로 시도해 주세요.");
    state.photo = d; $("ph-prev").src = d;
    $("ph-prev").classList.remove("hidden"); $("ph-hint").classList.add("hidden"); $("ph-clear").classList.remove("hidden");
  } catch { showErr("사진을 읽지 못했어요."); }
}
async function submitWorkout(e) {
  e.preventDefault();
  const b = $("wo-btn"); b.disabled = true; b.textContent = "등록 중...";
  const m = state.me, ref = doc(collection(db, "kgb_workouts"));
  const post = { uid: uidOf(m), memberName: m.name, memberNumber: m.number, memberPosition: m.position,
    date: $("wo-date").value || today(), duration: num($("wo-duration").value) || 60, type: state.type,
    note: $("wo-note").value.trim(), photoUrl: state.photo, cheers: [], comments: [], createdAt: Date.now() };
  const p = setDoc(ref, post);
  try {
    const r = await withTimeout(p, 8000, "T");   // 규칙 거부 등 실패는 여기서 예외로 잡혀요
    p.catch(err => showErr(`저장에 실패했어요 (${err.code || err.message}). 방금 기록이 사라질 수 있어요.`));
    state.lastId = ref.id;
    $("ok-sum").textContent = `${post.date} · ${post.type} (${post.duration}분)` + (r === "T" ? " — 네트워크가 느려 서버 저장을 확인하는 중이에요." : " 기록이 등록되었어요.");
    $("wo-note").value = ""; clearPhoto();
    $("ok").classList.remove("hidden");
    state.timer = setTimeout(goPost, 1800);
  } catch (err) {
    showErr(`저장에 실패했어요 (${err.code || err.message}). 입력한 내용은 그대로 두었어요. Firestore 보안 규칙을 확인해 주세요.`);
  } finally { b.disabled = false; b.textContent = "등록하기"; }
}
function goPost() {
  clearTimeout(state.timer); $("ok").classList.add("hidden"); switchTab("feed");
  setTimeout(() => { const el = $("post-" + state.lastId); if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("hl"); } }, 150);
}

/* ---------- 피드 ---------- */
async function cheer(id) {
  const p = state.workouts.find(w => w.id === id), u = uidOf(state.me); if (!p) return;
  const on = (p.cheers || []).includes(u);
  try { await updateDoc(doc(db, "kgb_workouts", id), { cheers: on ? arrayRemove(u) : arrayUnion(u) }); }
  catch (e) { showErr(`응원 저장 실패 (${e.code || e.message})`); }
}
async function comment(id, input) {
  const t = input.value.trim(); if (!t) return; input.value = "";
  try { await updateDoc(doc(db, "kgb_workouts", id), { comments: arrayUnion({ author: `${state.me.name}(#${state.me.number})`, text: t, createdAt: Date.now() }) }); }
  catch (e) { input.value = t; showErr(`댓글 저장 실패 (${e.code || e.message})`); }
}
async function delPost(id) {
  if (!confirm("이 운동 기록을 삭제할까요?")) return;
  try { await deleteDoc(doc(db, "kgb_workouts", id)); } catch (e) { showErr(`삭제 실패 (${e.code || e.message})`); }
}
function showPhoto(id) {
  const p = state.workouts.find(w => w.id === id), u = p && safePhoto(p.photoUrl);
  if (u) { $("pm-img").src = u; $("pm").classList.remove("hidden"); }
}
function card(p) {
  const me = uidOf(state.me), cs = p.cheers || [], cm = p.comments || [], ph = safePhoto(p.photoUrl), id = esc(p.id);
  return `<article id="post-${id}" class="card">
  <div class="row between"><div><span class="num">#${esc(p.memberNumber)}</span> <b>${esc(p.memberName)}</b> <small>· ${esc(p.date)}</small></div>
  <div><span class="chip">${esc(p.type)} · ${esc(p.duration)}분</span>${p.uid === me ? ` <button class="lnk" data-act="del" data-id="${id}">삭제</button>` : ""}</div></div>
  <p class="note">${esc(p.note)}</p>
  ${ph ? `<img class="ph" src="${ph}" alt="운동 인증샷" data-act="photo" data-id="${id}">` : ""}
  <div class="row between"><button class="cheer ${cs.includes(me) ? "on" : ""}" data-act="cheer" data-id="${id}">🔥 화이팅 (${cs.length})</button><small>댓글 ${cm.length}개</small></div>
  <div class="cm">${cm.map(c => `<div><b style="color:#ffb27a">${esc(c.author)}</b> ${esc(c.text)}</div>`).join("") || "<small>첫 댓글을 남겨보세요.</small>"}
  <form class="row" data-id="${id}"><input id="ci-${id}" class="inp" placeholder="응원 댓글 입력..." maxlength="200"><button class="btn sm">등록</button></form></div></article>`;
}
function renderFeed() {
  const ms = $("f-member"), cur = ms.value;
  const opts = '<option value="ALL">전체 팀원</option>' + state.members.map(m => `<option value="${esc(uidOf(m))}">#${esc(m.number)} ${esc(m.name)}</option>`).join("");
  if (ms.dataset.h !== opts) { ms.innerHTML = opts; ms.dataset.h = opts; }
  ms.value = [...ms.options].some(o => o.value === cur) ? cur : "ALL";
  const ft = $("f-type").value, fm = ms.value;
  const list = state.workouts.filter(w => (ft === "ALL" || w.type === ft) && (fm === "ALL" || w.uid === fm));
  const box = $("feed"), drafts = {};
  box.querySelectorAll('input[id^="ci-"]').forEach(i => { if (i.value) drafts[i.id] = i.value; });   // 작성 중인 댓글 보존
  const act = document.activeElement && document.activeElement.id;
  box.innerHTML = list.length ? list.map(card).join("") : '<div class="card empty" style="grid-column:1/-1">등록된 운동 인증이 없어요. \'운동 인증하기\'에서 첫 기록을 남겨보세요!</div>';
  for (const k in drafts) { const el = $(k); if (el) el.value = drafts[k]; }
  if (act && act.startsWith("ci-")) { const el = $(act); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }
}

/* ---------- 기록 / 통계 ---------- */
function drawChart(key, id, cfg) { if (charts[key]) charts[key].destroy(); charts[key] = new Chart($(id), cfg); }
const opt = (max, stacked) => ({ responsive: true, maintainAspectRatio: false,
  scales: { y: { beginAtZero: true, max, stacked, ticks: { color: "#94a3b8", precision: 0 }, grid: { color: "rgba(255,255,255,.06)" } }, x: { stacked, ticks: { color: "#cbd5e1" }, grid: { display: false } } },
  plugins: { legend: { labels: { color: "#e2e8f0" } } } });

function teamStats(months) {
  const c = cutoff(months), tw = state.workouts.filter(w => w.type === "팀운동" && w.date >= c);
  const ds = [...new Set(tw.map(w => w.date))].sort();
  const stats = state.members.map(m => {
    const n = new Set(tw.filter(w => w.uid === uidOf(m)).map(w => w.date)).size;
    return { name: m.name, number: m.number, count: n, total: ds.length, rate: ds.length ? Math.round(n / ds.length * 100) : 0 };
  }).sort((a, b) => b.rate - a.rate || b.count - a.count || a.number - b.number);
  return { ds, stats };
}
function renderRecords() {
  $("mvp").innerHTML = PERIODS.map(([, l, m]) => {
    const { ds, stats } = teamStats(m), t = stats[0];
    return `<div class="card" style="margin:0"><small style="color:#ff8a3d;font-weight:700">${l} 출석왕</small>
    <div style="font-weight:900;font-size:16px">${ds.length && t ? `#${esc(t.number)} ${esc(t.name)} (${t.rate}%)` : "기록 없음"}</div>
    <small>${ds.length && t ? `팀운동 ${ds.length}회 중 ${t.count}회` : "팀운동 기록 대기 중"}</small></div>`;
  }).join("");
  $("p-btn").innerHTML = PERIODS.map(([k, l]) => `<button class="pb ${k === state.period ? "on" : ""}" data-act="period" data-v="${k}">${l}</button>`).join("");
  const cur = PERIODS.find(p => p[0] === state.period) || PERIODS[0];

  // 전체 운동 현황 (개인 운동 포함)
  const c = cutoff(cur[2]), ow = state.workouts.filter(w => w.date >= c);
  const rows = state.members.map(m => {
    const mine = ow.filter(w => w.uid === uidOf(m)), by = {};
    mine.forEach(w => by[w.type] = (by[w.type] || 0) + 1);
    return { label: `#${m.number} ${m.name}`, n: mine.length, min: mine.reduce((s, w) => s + num(w.duration), 0), by };
  }).sort((a, b) => b.n - a.n || b.min - a.min);
  $("o-body").innerHTML = rows.length ? rows.map((r, i) => `<tr><td>${i + 1}위</td><td><b>${esc(r.label)}</b></td><td>${r.n}회</td><td>${Math.floor(r.min / 60)}시간 ${r.min % 60}분</td>
    <td>${Object.entries(r.by).map(([t, n]) => `${esc(t)} ${n}`).join(" · ") || "-"}</td></tr>`).join("") : '<tr><td colspan="5" class="mu">등록된 팀원이 없어요.</td></tr>';
  drawChart("o", "c-overall", { type: "bar", data: { labels: rows.map(r => r.label),
    datasets: TYPES.map(([t]) => ({ label: t, data: rows.map(r => r.by[t] || 0), backgroundColor: COLORS[t], borderRadius: 4 })) }, options: opt(undefined, true) });

  // 팀운동 참석률
  const { stats } = teamStats(cur[2]);
  $("p-body").innerHTML = stats.length ? stats.map((s, i) => `<tr><td>${i + 1}위</td><td><b>#${esc(s.number)} ${esc(s.name)}</b></td><td>${s.count} / ${s.total}회</td><td style="color:#ff8a3d;font-weight:700">${s.rate}%</td></tr>`).join("") : '<tr><td colspan="4" class="mu">등록된 팀원이 없어요.</td></tr>';
  drawChart("p", "c-period", { type: "bar", data: { labels: stats.map(s => `#${s.number} ${s.name}`), datasets: [{ label: `${cur[1]} 참석률 (%)`, data: stats.map(s => s.rate), backgroundColor: "#ff6b00", borderRadius: 8 }] }, options: opt(100, false) });

  const months = [...new Set([...state.workouts.filter(w => w.type === "팀운동").map(w => String(w.date).slice(0, 7)), today().slice(0, 7)])].sort().reverse();
  const sel = $("mo-sel"), prev = sel.value, h = months.join();
  if (sel.dataset.h !== h) { sel.innerHTML = months.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join(""); sel.dataset.h = h; }
  sel.value = months.includes(prev) ? prev : months[0];
  renderMonthly();
  renderMatrix();
}
function renderMonthly() {
  const mo = $("mo-sel").value || today().slice(0, 7);
  const tw = state.workouts.filter(w => w.type === "팀운동" && String(w.date).startsWith(mo)), ds = new Set(tw.map(w => w.date));
  $("mo-info").textContent = `${mo} 팀운동 ${ds.size}회 기준`;
  const rates = state.members.map(m => ds.size ? Math.round(new Set(tw.filter(w => w.uid === uidOf(m)).map(w => w.date)).size / ds.size * 100) : 0);
  drawChart("m", "c-month", { type: "bar", data: { labels: state.members.map(m => `#${m.number} ${m.name}`), datasets: [{ label: `${mo} 참석률 (%)`, data: rates, backgroundColor: "#f5c518", borderRadius: 8 }] }, options: opt(100, false) });
}
function renderMatrix() {
  const tw = state.workouts.filter(w => w.type === "팀운동"), ds = [...new Set(tw.map(w => w.date))].sort().reverse();
  if (!ds.length || !state.members.length) { $("matrix").innerHTML = '<div class="empty">아직 \'팀운동\'으로 등록된 출석 기록이 없어요.</div>'; return; }
  $("matrix").innerHTML = `<table><thead><tr><th>날짜</th>${state.members.map(m => `<th style="text-align:center">#${esc(m.number)} ${esc(m.name)}</th>`).join("")}</tr></thead><tbody>
  ${ds.map(d => { const day = tw.filter(w => w.date === d); return `<tr><td><b>${esc(d)}</b></td>${state.members.map(m => { const ok = day.some(w => w.uid === uidOf(m)); return `<td style="text-align:center;font-weight:900;color:${ok ? "#34d399" : "#475569"}">${ok ? "O" : "-"}</td>`; }).join("")}</tr>`; }).join("")}</tbody></table>`;
}

/* ---------- 이벤트 연결 ---------- */
const acts = {
  login, redirect: redirectLogin, logout: () => signOut(auth),
  tab: d => switchTab(d.v), period: d => { state.period = d.v; renderRecords(); },
  dur: d => { $("wo-duration").value = d.v; }, type: d => selType(d.v),
  clearPhoto, goPost, closePhoto: () => $("pm").classList.add("hidden"),
  cheer: d => cheer(d.id), del: d => delPost(d.id), photo: d => showPhoto(d.id)
};
document.addEventListener("click", e => { const t = e.target.closest("[data-act]"); if (t && acts[t.dataset.act]) acts[t.dataset.act](t.dataset); });
$("feed").addEventListener("submit", e => { const f = e.target.closest("form[data-id]"); if (f) { e.preventDefault(); comment(f.dataset.id, f.querySelector("input")); } });
$("ob-form").addEventListener("submit", onboard);
$("wo-form").addEventListener("submit", submitWorkout);
$("wo-photo").addEventListener("change", pickPhoto);
$("f-type").addEventListener("change", renderFeed);
$("f-member").addEventListener("change", renderFeed);
$("mo-sel").addEventListener("change", renderMonthly);

/* ---------- 시작 ---------- */
$("wo-type").innerHTML = TYPES.map(([t, e]) => `<button type="button" class="tb" data-act="type" data-v="${t}">${e} ${t}</button>`).join("");
$("wo-date").value = today(); selType("농구");
if (/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|; wv\)/i.test(navigator.userAgent)) $("inapp").classList.remove("hidden");
gate("check");
let ready = false;
setTimeout(() => { if (!ready && !state.user) gate("login"); }, 4000);
getRedirectResult(auth).catch(e => gate("login", `로그인 오류 (${e.code || "unknown"})`));
onAuthStateChanged(auth, u => { ready = true; resolveUser(u); });
</script>
</body>
</html>

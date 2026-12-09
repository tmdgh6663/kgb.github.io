<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KGB WORKOUT — 농구팀 운동 기록 & 출석 트래커</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    :root {
      --bg-navy: #0b132b;
      --bg-card: #121d3d;
      --bg-card-2: #17244b;
      --accent-orange: #ff6b00;
      --accent-gold: #f5c518;
    }
    body {
      background: radial-gradient(circle at top, #162347 0%, #0b132b 55%, #070c1b 100%);
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, sans-serif;
      min-height: 100vh;
    }
    .glass-card {
      background: rgba(18, 29, 61, 0.9);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .orange-btn {
      background: linear-gradient(135deg, #ff7b1c 0%, #ff5500 100%);
      box-shadow: 0 8px 24px -6px rgba(255, 107, 0, 0.55);
      transition: transform 0.15s ease, filter 0.15s ease;
    }
    .orange-btn:hover:not(:disabled) {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
    .orange-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .highlight-post {
      animation: postPulse 2.4s ease-out;
      border-color: #ff6b00 !important;
      box-shadow: 0 0 0 2px rgba(255, 107, 0, 0.45), 0 12px 30px -8px rgba(255, 107, 0, 0.35);
    }
    @keyframes postPulse {
      0% { transform: scale(1.015); box-shadow: 0 0 0 6px rgba(255, 107, 0, 0.45); }
      100% { transform: scale(1); box-shadow: 0 0 0 2px rgba(255, 107, 0, 0.35); }
    }
  </style>
</head>
<body class="antialiased selection:bg-orange-500 selection:text-white">

  <template id="kgb-emblem-template">
    <svg viewBox="0 0 120 120" class="w-full h-full" aria-label="KGB Basketball Emblem">
      <rect width="120" height="120" rx="24" fill="#F5C518" />
      <path d="M22 34c8-10 20-16 32-12 6-5 15-5 21 0 11-3 22 4 25 14-8 4-15 11-18 20L35 66c-4-11-9-22-13-32z" fill="#0B132B" opacity="0.92"/>
      <path d="M36 92c10 7 24 12 36 14 10-7 18-17 22-28-9-2-18 2-24 9l-34 5z" fill="#0B132B" opacity="0.92"/>
      <path d="M60 16L94 27v33c0 22-14 38-34 46-20-8-34-24-34-46V27l34-11z" fill="#FFFFFF" stroke="#0B132B" stroke-width="5"/>
      <text x="60" y="51" text-anchor="middle" font-size="22" font-weight="900" fill="#F5C518" stroke="#0B132B" stroke-width="1.6" letter-spacing="1">KGB</text>
      <rect x="20" y="56" width="80" height="15" rx="3" fill="#0B132B" />
      <text x="60" y="67" text-anchor="middle" font-size="8.5" font-weight="800" fill="#F5C518" letter-spacing="1.4">BASKETBALL</text>
      <path d="M36 74h48c-2 12-11 21-24 25-13-4-22-13-24-25z" fill="#B45309" stroke="#0B132B" stroke-width="2.5"/>
      <path d="M60 74v25M38 82c14 2 30 2 44 0M44 74c3 8 6 16 8 23M76 74c-3 8-6 16-8 23" stroke="#0B132B" stroke-width="2" fill="none"/>
      <polygon points="60,96 62,100 66,100.5 63,103.5 63.8,107.5 60,105.5 56.2,107.5 57,103.5 54,100.5 58,100" fill="#F5C518" stroke="#0B132B" stroke-width="1"/>
    </svg>
  </template>

  <!-- 로그인 / 로스터 합류 게이트 -->
  <div id="auth-gate" class="min-h-screen flex items-center justify-center p-4">
    <div class="glass-card w-full max-w-md rounded-3xl p-7 shadow-2xl">
      <div class="flex flex-col items-center text-center">
        <div id="gate-emblem" class="w-24 h-24 rounded-2xl overflow-hidden shadow-lg mb-4"></div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium mb-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Firebase 실시간 클라우드 (kgb-66349)
        </div>
        <h1 class="text-2xl font-black tracking-tight text-white">KGB WORKOUT</h1>
        <p class="text-sm text-slate-300 mt-1">
          Google 계정으로 한 번 로그인하면 자동 로그인이 유지되며 팀 운동과 개인 훈련을 공유합니다.
        </p>
      </div>

      <div id="auth-checking" class="mt-7 py-6 flex flex-col items-center justify-center gap-3 text-slate-300 text-sm">
        <div class="w-8 h-8 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>
        <span>Google 자동 로그인 상태를 확인하고 있습니다...</span>
      </div>

      <div id="auth-login-box" class="hidden mt-7 space-y-3">
        <button id="btn-google-login" type="button" onclick="handleGoogleLogin()"
          class="w-full py-3.5 px-4 rounded-2xl bg-white text-slate-900 font-bold text-sm flex items-center justify-center gap-3 shadow-md hover:bg-slate-100 transition">
          <svg class="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>
          </svg>
          Google 계정으로 로그인
        </button>

        <div id="auth-error-box" class="hidden rounded-2xl bg-rose-950/70 border border-rose-500/40 p-3.5 text-xs text-rose-200 space-y-2.5">
          <div id="auth-error-text" class="leading-relaxed"></div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="handleGoogleRedirectLogin()" class="px-3 py-1.5 rounded-xl bg-orange-500 text-white font-semibold">
              리다이렉트 재시도
            </button>
            <button type="button" onclick="copyCurrentHostname()" class="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-semibold">
              현재 도메인 복사
            </button>
            <button type="button" onclick="resetLocalSession()" class="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700">
              캐시 초기화
            </button>
          </div>
        </div>
      </div>

      <div id="onboarding-box" class="hidden mt-6 space-y-4">
        <div class="rounded-2xl bg-slate-900/70 border border-white/10 p-3.5 flex items-center justify-between">
          <div class="min-w-0">
            <div class="text-[11px] text-orange-400 font-semibold">Google 계정 연결됨</div>
            <div id="connected-google-email" class="text-xs text-slate-200 truncate"></div>
          </div>
          <button type="button" onclick="handleLogout()" class="text-xs text-slate-400 hover:text-white underline shrink-0 ml-2">
            다른 계정
          </button>
        </div>

        <h2 class="text-base font-bold text-white">KGB 로스터 프로필 등록</h2>
        <form id="onboarding-form" onsubmit="handleOnboardingSubmit(event)" class="space-y-3">
          <div>
            <label class="block text-xs text-slate-300 mb-1">이름 *</label>
            <input id="ob-name" type="text" required placeholder="예: 홍길동"
              class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-300 mb-1">등번호 *</label>
              <input id="ob-number" type="number" min="0" max="99" required placeholder="예: 11"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label class="block text-xs text-slate-300 mb-1">포지션 *</label>
              <select id="ob-position"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500">
                <option value="PG">PG (포인트가드)</option>
                <option value="SG">SG (슈팅가드)</option>
                <option value="SF">SF (스몰포워드)</option>
                <option value="PF">PF (파워포워드)</option>
                <option value="C">C (센터)</option>
              </select>
            </div>
          </div>
          <button id="btn-onboarding-submit" type="submit" class="w-full py-3.5 rounded-2xl orange-btn font-bold text-sm text-white">
            로스터 합류 및 시작하기
          </button>
        </form>
      </div>
    </div>
  </div>

  <!-- 메인 앱 -->
  <div id="main-app" class="hidden min-h-screen pb-16">
    <header class="sticky top-0 z-30 bg-[#0b132b]/90 backdrop-blur-md border-b border-white/10">
      <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 shrink-0">
          <div id="header-emblem" class="w-9 h-9 rounded-xl overflow-hidden"></div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-black tracking-tight text-white text-base">KGB</span>
              <span class="hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/30 font-semibold">
                WORKOUT
              </span>
            </div>
          </div>
        </div>

        <nav class="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-2xl border border-white/10">
          <button type="button" data-tab="feed" onclick="switchTab('feed')"
            class="nav-tab px-4 py-1.5 rounded-xl text-sm font-semibold transition">
            팀 피드
          </button>
          <button type="button" data-tab="records" onclick="switchTab('records')"
            class="nav-tab px-4 py-1.5 rounded-xl text-sm font-semibold transition">
            팀 운동 기록
          </button>
          <button type="button" data-tab="certify" onclick="switchTab('certify')"
            class="nav-tab px-4 py-1.5 rounded-xl text-sm font-semibold transition">
            운동 인증하기
          </button>
        </nav>

        <div class="flex items-center gap-2">
          <div id="user-badge" class="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
            <span class="text-orange-400 font-bold" id="user-badge-num">#-</span>
            <span id="user-badge-name">선수</span>
          </div>
          <button type="button" onclick="handleLogout()" title="로그아웃"
            class="p-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition">
            <i data-lucide="log-out" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <div class="md:hidden grid grid-cols-3 border-t border-white/10 bg-[#0b132b]">
        <button type="button" data-tab="feed" onclick="switchTab('feed')"
          class="nav-tab py-2.5 text-xs font-bold text-center border-b-2 border-transparent">
          팀 피드
        </button>
        <button type="button" data-tab="records" onclick="switchTab('records')"
          class="nav-tab py-2.5 text-xs font-bold text-center border-b-2 border-transparent">
          팀 운동 기록
        </button>
        <button type="button" data-tab="certify" onclick="switchTab('certify')"
          class="nav-tab py-2.5 text-xs font-bold text-center border-b-2 border-transparent">
          운동 인증하기
        </button>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 pt-6 space-y-6">
      <!-- TAB 1: 팀 피드 -->
      <section id="view-feed" class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl font-black text-white">팀 피드</h2>
            <p class="text-xs text-slate-400">KGB 팀원들의 실시간 개인 훈련 및 팀운동 인증 타임라인</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <select id="filter-type" onchange="renderFeed()"
              class="px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-slate-200">
              <option value="ALL">전체 운동 종류</option>
              <option value="농구">농구</option>
              <option value="헬스">헬스</option>
              <option value="러닝">러닝</option>
              <option value="팀운동">팀운동</option>
              <option value="기타">기타</option>
            </select>
            <select id="filter-member" onchange="renderFeed()"
              class="px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-slate-200">
              <option value="ALL">전체 팀원</option>
            </select>
          </div>
        </div>

        <div id="feed-list" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
      </section>

      <!-- TAB 2: 팀 운동 기록 -->
      <section id="view-records" class="hidden space-y-6">
        <div>
          <h2 class="text-xl font-black text-white">팀 운동 기록</h2>
          <p class="text-xs text-slate-400">운동 종류가 '팀운동'으로 기록된 날짜별 전체 출석 현황 및 기간별 참석률 MVP</p>
        </div>

        <div id="mvp-cards" class="grid grid-cols-2 lg:grid-cols-4 gap-3"></div>

        <div class="glass-card rounded-2xl p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 class="text-base font-bold text-white">기간별 팀운동 참석률 순위</h3>
            <div id="period-tabs" class="inline-flex flex-wrap gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-white/10">
              <button type="button" data-period="1M" onclick="setPeriod('1M')" class="period-btn px-3 py-1 rounded-lg text-xs font-bold">최근 1달</button>
              <button type="button" data-period="3M" onclick="setPeriod('3M')" class="period-btn px-3 py-1 rounded-lg text-xs font-bold">최근 3달</button>
              <button type="button" data-period="6M" onclick="setPeriod('6M')" class="period-btn px-3 py-1 rounded-lg text-xs font-bold">최근 6달</button>
              <button type="button" data-period="1Y" onclick="setPeriod('1Y')" class="period-btn px-3 py-1 rounded-lg text-xs font-bold">최근 1년</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
            <div class="h-60">
              <canvas id="periodAttendanceChart"></canvas>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="border-b border-white/10 text-slate-400">
                    <th class="py-2 pr-2">순위</th>
                    <th class="py-2 px-2">팀원</th>
                    <th class="py-2 px-2">출석</th>
                    <th class="py-2 pl-2 text-right">참석률</th>
                  </tr>
                </thead>
                <tbody id="period-ranking-body" class="divide-y divide-white/5"></tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="glass-card rounded-2xl p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-base font-bold text-white">월간 팀운동 참석률</h3>
              <p id="monthly-session-info" class="text-xs text-slate-400"></p>
            </div>
            <select id="month-selector" onchange="renderMonthlyAttendance()"
              class="px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-slate-200"></select>
          </div>
          <div class="h-56">
            <canvas id="monthlyAttendanceChart"></canvas>
          </div>
        </div>

        <div class="glass-card rounded-2xl p-5 space-y-3">
          <h3 class="text-base font-bold text-white">날짜별 팀원 출석 현황표</h3>
          <p class="text-xs text-slate-400">'팀운동'으로 인증된 모든 날짜 기준 팀원별 출석(O) / 미참석(-) 기록입니다.</p>
          <div id="daily-matrix-container" class="overflow-x-auto"></div>
        </div>
      </section>

      <!-- TAB 3: 운동 인증하기 -->
      <section id="view-certify" class="hidden max-w-2xl mx-auto">
        <div class="glass-card rounded-3xl p-6 space-y-5">
          <div>
            <h2 class="text-xl font-black text-white">운동 인증하기</h2>
            <p class="text-xs text-slate-400">운동일, 운동 종류('팀운동' 포함), 시간, 세부 내용을 입력하세요. (인증샷은 선택)</p>
          </div>

          <form id="workout-form" onsubmit="handleWorkoutSubmit(event)" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1.5">운동일 *</label>
                <input id="wo-date" type="date" required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1.5">운동 시간 (분) *</label>
                <div class="flex items-center gap-2">
                  <input id="wo-duration" type="number" min="5" max="600" value="60" required
                    class="w-24 px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500" />
                  <button type="button" onclick="setDuration(30)" class="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold">30분</button>
                  <button type="button" onclick="setDuration(60)" class="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold">60분</button>
                  <button type="button" onclick="setDuration(120)" class="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold">120분</button>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">운동 종류 *</label>
              <div id="wo-type-buttons" class="grid grid-cols-3 sm:grid-cols-5 gap-2">
                <button type="button" data-type="농구" onclick="selectWorkoutType('농구')" class="wo-type-btn py-2.5 px-3 rounded-xl border text-xs font-bold transition">🏀 농구</button>
                <button type="button" data-type="헬스" onclick="selectWorkoutType('헬스')" class="wo-type-btn py-2.5 px-3 rounded-xl border text-xs font-bold transition">🏋️ 헬스</button>
                <button type="button" data-type="러닝" onclick="selectWorkoutType('러닝')" class="wo-type-btn py-2.5 px-3 rounded-xl border text-xs font-bold transition">🏃 러닝</button>
                <button type="button" data-type="팀운동" onclick="selectWorkoutType('팀운동')" class="wo-type-btn py-2.5 px-3 rounded-xl border text-xs font-bold transition">🏆 팀운동</button>
                <button type="button" data-type="기타" onclick="selectWorkoutType('기타')" class="wo-type-btn py-2.5 px-3 rounded-xl border text-xs font-bold transition">⚡ 기타</button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">세부 운동 내용 *</label>
              <textarea id="wo-note" rows="3" required placeholder="예: 3점슛 100개, 전술 연습, 하체 웨이트 등"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"></textarea>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="block text-xs font-semibold text-slate-300">인증샷 첨부 (선택)</label>
                <button id="btn-clear-photo" type="button" onclick="clearSelectedPhoto()" class="hidden text-xs text-slate-400 hover:text-rose-400">
                  사진 제거
                </button>
              </div>
              <label for="wo-photo-input"
                class="flex flex-col items-center justify-center border-2 border-dashed border-white/15 hover:border-orange-500/60 rounded-2xl p-5 cursor-pointer bg-slate-900/50 transition">
                <img id="wo-photo-preview" src="" alt="인증샷 미리보기" class="hidden max-h-56 rounded-xl object-contain mb-2" />
                <span id="wo-photo-placeholder" class="text-xs text-slate-300">사진 촬영 또는 갤러리에서 선택 (없어도 등록 가능)</span>
                <span id="wo-photo-change-hint" class="hidden text-xs text-orange-400 font-semibold mt-1">다른 사진으로 변경하려면 터치하세요</span>
              </label>
              <input id="wo-photo-input" type="file" accept="image/*" class="hidden" onchange="handlePhotoChange(event)" />
            </div>

            <button id="btn-workout-submit" type="submit" class="w-full py-3.5 rounded-2xl orange-btn font-bold text-sm text-white">
              등록하기
            </button>
          </form>
        </div>
      </section>
    </main>
  </div>

  <!-- 게시물 등록 완료 확인 팝업 모달 -->
  <div id="success-modal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="glass-card w-full max-w-sm rounded-3xl p-6 text-center space-y-4 border border-orange-500/40">
      <div class="w-12 h-12 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center mx-auto">
        <i data-lucide="check-circle-2" class="w-7 h-7"></i>
      </div>
      <div>
        <h3 class="text-lg font-black text-white">운동 인증 등록 완료!</h3>
        <p id="success-modal-summary" class="text-xs text-slate-300 mt-1"></p>
      </div>
      <button type="button" onclick="goToCreatedPost()" class="w-full py-3 rounded-2xl orange-btn text-sm font-bold text-white">
        팀 피드에서 바로 확인하기
      </button>
    </div>
  </div>

  <!-- 사진 확대 모달 -->
  <div id="photo-modal" onclick="closePhotoModal()" class="hidden fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
    <img id="photo-modal-img" src="" alt="확대 인증샷" class="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl" />
  </div>

  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
    import {
      getAuth,
      GoogleAuthProvider,
      browserLocalPersistence,
      setPersistence,
      signInWithPopup,
      signInWithRedirect,
      getRedirectResult,
      signOut,
      onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
    import {
      getFirestore,
      collection,
      doc,
      getDoc,
      setDoc,
      addDoc,
      deleteDoc,
      updateDoc,
      onSnapshot,
      arrayUnion
    } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

    const firebaseConfig = {
      apiKey: "AIzaSyCM1WvxV9eoFfevowhbvmBKsO0q_3t7Drg",
      authDomain: "kgb-66349.firebaseapp.com",
      projectId: "kgb-66349",
      storageBucket: "kgb-66349.firebasestorage.app",
      messagingSenderId: "1055270765218",
      appId: "1:1055270765218:web:dc8df6bb60771a3ea14dfb",
      measurementId: "G-ZN9KGTWWD5"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    const state = {
      firebaseUser: null,
      currentMember: null,
      members: [],
      workouts: [],
      selectedType: "농구",
      selectedPhotoDataUrl: "",
      activeTab: "feed",
      activePeriod: "1M",
      lastCreatedPostId: null,
      autoRedirectTimer: null
    };

    let periodChartInstance = null;
    let monthlyChartInstance = null;

    function withTimeout(promise, ms = 1500, fallbackValue = null) {
      return Promise.race([
        promise,
        new Promise((resolve) => setTimeout(() => resolve(fallbackValue), ms))
      ]);
    }

    function getTodayISO() {
      const now = new Date();
      const offsetMs = now.getTimezoneOffset() * 60000;
      return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
    }

    function mountEmblems() {
      const tpl = document.getElementById("kgb-emblem-template");
      if (!tpl) return;
      ["gate-emblem", "header-emblem"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.innerHTML = "";
          el.appendChild(tpl.content.cloneNode(true));
        }
      });
    }

    function showCheckingAuth() {
      document.getElementById("auth-gate").classList.remove("hidden");
      document.getElementById("main-app").classList.add("hidden");
      document.getElementById("auth-checking").classList.remove("hidden");
      document.getElementById("auth-login-box").classList.add("hidden");
      document.getElementById("onboarding-box").classList.add("hidden");
    }

    function showLoginBox(errorMsg = "") {
      document.getElementById("auth-gate").classList.remove("hidden");
      document.getElementById("main-app").classList.add("hidden");
      document.getElementById("auth-checking").classList.add("hidden");
      document.getElementById("auth-login-box").classList.remove("hidden");
      document.getElementById("onboarding-box").classList.add("hidden");

      const errBox = document.getElementById("auth-error-box");
      const errText = document.getElementById("auth-error-text");
      if (errorMsg) {
        errText.textContent = errorMsg;
        errBox.classList.remove("hidden");
      } else {
        errBox.classList.add("hidden");
      }
    }

    function showOnboardingBox(user) {
      document.getElementById("auth-gate").classList.remove("hidden");
      document.getElementById("main-app").classList.add("hidden");
      document.getElementById("auth-checking").classList.add("hidden");
      document.getElementById("auth-login-box").classList.add("hidden");
      document.getElementById("onboarding-box").classList.remove("hidden");
      document.getElementById("connected-google-email").textContent = user?.email || user?.displayName || "Google 계정";
    }

    function enterMainApp(member) {
      state.currentMember = member;
      document.getElementById("auth-gate").classList.add("hidden");
      document.getElementById("main-app").classList.remove("hidden");
      document.getElementById("user-badge-num").textContent = `#${member.number}`;
      document.getElementById("user-badge-name").textContent = member.name;
      switchTab(state.activeTab || "feed");
      renderAll();
    }

    async function resolveUserAfterAuth(user) {
      if (!user) {
        state.firebaseUser = null;
        state.currentMember = null;
        showLoginBox("");
        return;
      }
      state.firebaseUser = user;

      try {
        const snap = await withTimeout(getDoc(doc(db, "kgb_members", user.uid)), 1200, null);
        if (snap && snap.exists()) {
          enterMainApp({ id: snap.id, ...snap.data() });
          return;
        }
      } catch (e) {
        console.warn("멤버 조회 지연/오류, 온보딩으로 전환:", e);
      }
      showOnboardingBox(user);
    }

    window.handleGoogleLogin = async function () {
      document.getElementById("auth-error-box").classList.add("hidden");
      try {
        await withTimeout(setPersistence(auth, browserLocalPersistence), 1000, null);
        const result = await signInWithPopup(auth, provider);
        if (result?.user) {
          await resolveUserAfterAuth(result.user);
        }
      } catch (err) {
        const code = err?.code || "unknown";
        if (code === "auth/unauthorized-domain") {
          showLoginBox(
            `현재 도메인(${window.location.hostname})이 Firebase 승인 도메인에 없습니다. Firebase 콘솔 → Authentication → 설정 → 승인된 도메인에 추가하거나 정식 주소(https://kgb-66349.web.app)로 접속해 주세요.`
          );
        } else if (code === "auth/popup-blocked" || code === "auth/cancelled-popup-request") {
          await handleGoogleRedirectLogin();
        } else {
          showLoginBox(`Google 로그인 오류 (${code}): ${err?.message || "로그인에 실패했습니다."}`);
        }
      }
    };

    window.handleGoogleRedirectLogin = async function () {
      try {
        await withTimeout(setPersistence(auth, browserLocalPersistence), 1000, null);
        await signInWithRedirect(auth, provider);
      } catch (err) {
        showLoginBox(`리다이렉트 로그인 오류 (${err?.code || "unknown"}): ${err?.message || ""}`);
      }
    };

    window.copyCurrentHostname = async function () {
      const host = window.location.hostname;
      try {
        await navigator.clipboard.writeText(host);
        alert(`현재 도메인이 복사되었습니다: ${host}`);
      } catch {
        prompt("아래 도메인을 복사해 Firebase 승인된 도메인에 추가하세요:", host);
      }
    };

    window.resetLocalSession = function () {
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch {}
      showLoginBox("");
    };

    window.handleLogout = async function () {
      try {
        await signOut(auth);
      } catch {}
      state.firebaseUser = null;
      state.currentMember = null;
      showLoginBox("");
    };

    window.handleOnboardingSubmit = async function (event) {
      event.preventDefault();
      if (!state.firebaseUser) {
        showLoginBox("Google 로그인이 먼저 필요합니다.");
        return;
      }
      const btn = document.getElementById("btn-onboarding-submit");
      btn.disabled = true;
      btn.textContent = "등록 중...";

      const memberData = {
        uid: state.firebaseUser.uid,
        email: state.firebaseUser.email || "",
        name: document.getElementById("ob-name").value.trim(),
        number: Number(document.getElementById("ob-number").value),
        position: document.getElementById("ob-position").value,
        createdAt: Date.now()
      };

      try {
        await withTimeout(setDoc(doc(db, "kgb_members", state.firebaseUser.uid), memberData, { merge: true }), 1500, null);
      } catch (e) {
        console.warn("멤버 저장 지연:", e);
      } finally {
        btn.disabled = false;
        btn.textContent = "로스터 합류 및 시작하기";
      }

      enterMainApp({ id: state.firebaseUser.uid, ...memberData });
    };

    window.switchTab = function (tabName) {
      state.activeTab = tabName;
      ["feed", "records", "certify"].forEach((t) => {
        document.getElementById(`view-${t}`).classList.toggle("hidden", t !== tabName);
      });
      document.querySelectorAll(".nav-tab").forEach((el) => {
        const active = el.dataset.tab === tabName;
        el.classList.toggle("bg-orange-500", active);
        el.classList.toggle("text-white", active);
        el.classList.toggle("text-slate-300", !active);
        el.classList.toggle("border-orange-500", active);
      });
      if (tabName === "records") {
        renderRecords();
      }
    };

    window.setDuration = function (mins) {
      document.getElementById("wo-duration").value = mins;
    };

    window.selectWorkoutType = function (type) {
      state.selectedType = type;
      document.querySelectorAll(".wo-type-btn").forEach((btn) => {
        const isSel = btn.dataset.type === type;
        btn.classList.toggle("bg-orange-500/20", isSel);
        btn.classList.toggle("border-orange-500", isSel);
        btn.classList.toggle("text-orange-300", isSel);
        btn.classList.toggle("bg-slate-900/70", !isSel);
        btn.classList.toggle("border-white/10", !isSel);
        btn.classList.toggle("text-slate-300", !isSel);
      });
    };

    function compressImageFile(file, maxWidth = 800, quality = 0.68) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const scale = Math.min(1, maxWidth / img.width);
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
          img.onerror = reject;
          img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    window.clearSelectedPhoto = function () {
      state.selectedPhotoDataUrl = "";
      document.getElementById("wo-photo-input").value = "";
      document.getElementById("wo-photo-preview").src = "";
      document.getElementById("wo-photo-preview").classList.add("hidden");
      document.getElementById("wo-photo-placeholder").classList.remove("hidden");
      document.getElementById("wo-photo-change-hint").classList.add("hidden");
      document.getElementById("btn-clear-photo").classList.add("hidden");
    };

    window.handlePhotoChange = async function (event) {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await withTimeout(compressImageFile(file), 3000, "");
        if (!dataUrl) return;
        state.selectedPhotoDataUrl = dataUrl;
        const preview = document.getElementById("wo-photo-preview");
        preview.src = dataUrl;
        preview.classList.remove("hidden");
        document.getElementById("wo-photo-placeholder").classList.add("hidden");
        document.getElementById("wo-photo-change-hint").classList.remove("hidden");
        document.getElementById("btn-clear-photo").classList.remove("hidden");
      } catch (e) {
        console.warn("이미지 처리 경고:", e);
      }
    };

    window.goToCreatedPost = function () {
      if (state.autoRedirectTimer) {
        clearTimeout(state.autoRedirectTimer);
        state.autoRedirectTimer = null;
      }
      document.getElementById("success-modal").classList.add("hidden");
      switchTab("feed");
      renderFeed();
      if (state.lastCreatedPostId) {
        setTimeout(() => {
          const card = document.getElementById(`post-${state.lastCreatedPostId}`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("highlight-post");
          }
        }, 120);
      }
    };

    window.handleWorkoutSubmit = async function (event) {
      event.preventDefault();
      if (!state.currentMember) return;

      const btn = document.getElementById("btn-workout-submit");
      btn.disabled = true;
      btn.textContent = "등록 중...";

      const dateVal = document.getElementById("wo-date").value || getTodayISO();
      const durationVal = Number(document.getElementById("wo-duration").value) || 60;
      const noteVal = document.getElementById("wo-note").value.trim();

      const newPost = {
        uid: state.currentMember.uid || state.currentMember.id,
        memberName: state.currentMember.name,
        memberNumber: state.currentMember.number,
        memberPosition: state.currentMember.position,
        date: dateVal,
        duration: durationVal,
        type: state.selectedType,
        note: noteVal,
        photoUrl: state.selectedPhotoDataUrl || "",
        cheers: [],
        comments: [],
        createdAt: Date.now()
      };

      const fallbackId = `local-${Date.now()}`;
      let createdId = fallbackId;

      try {
        const docRef = await withTimeout(addDoc(collection(db, "kgb_workouts"), newPost), 2500, null);
        if (docRef?.id) {
          createdId = docRef.id;
        }
      } catch (err) {
        console.warn("Firestore 저장 지연/오류, 로컬 피드 우선 반영:", err);
      } finally {
        btn.disabled = false;
        btn.textContent = "등록하기";
      }

      state.lastCreatedPostId = createdId;
      if (!state.workouts.some((w) => w.id === createdId)) {
        state.workouts = [{ id: createdId, ...newPost }, ...state.workouts];
      }

      document.getElementById("wo-note").value = "";
      clearSelectedPhoto();

      document.getElementById("success-modal-summary").textContent =
        `${dateVal} · ${newPost.type} (${durationVal}분) 기록이 등록되었습니다.`;
      document.getElementById("success-modal").classList.remove("hidden");
      renderAll();

      state.autoRedirectTimer = setTimeout(() => {
        goToCreatedPost();
      }, 1800);
    };

    window.toggleCheer = async function (postId) {
      const uid = state.currentMember?.uid || state.currentMember?.id;
      if (!uid) return;
      const post = state.workouts.find((p) => p.id === postId);
      if (!post) return;
      const cheers = Array.isArray(post.cheers) ? post.cheers : [];
      const nextCheers = cheers.includes(uid) ? cheers.filter((id) => id !== uid) : [...cheers, uid];
      post.cheers = nextCheers;
      renderFeed();
      try {
        await updateDoc(doc(db, "kgb_workouts", postId), { cheers: nextCheers });
      } catch {}
    };

    window.addComment = async function (event, postId) {
      event.preventDefault();
      if (!state.currentMember) return;
      const input = document.getElementById(`comment-input-${postId}`);
      const text = input?.value.trim();
      if (!text) return;

      const commentObj = {
        author: `${state.currentMember.name}(#${state.currentMember.number})`,
        text,
        createdAt: Date.now()
      };

      const post = state.workouts.find((p) => p.id === postId);
      if (post) {
        post.comments = [...(post.comments || []), commentObj];
      }
      input.value = "";
      renderFeed();

      try {
        await updateDoc(doc(db, "kgb_workouts", postId), {
          comments: arrayUnion(commentObj)
        });
      } catch {}
    };

    window.deletePost = async function (postId) {
      if (!confirm("이 운동 기록을 삭제할까요?")) return;
      state.workouts = state.workouts.filter((p) => p.id !== postId);
      renderAll();
      try {
        await deleteDoc(doc(db, "kgb_workouts", postId));
      } catch {}
    };

    window.openPhotoModal = function (url) {
      document.getElementById("photo-modal-img").src = url;
      document.getElementById("photo-modal").classList.remove("hidden");
    };

    window.closePhotoModal = function () {
      document.getElementById("photo-modal").classList.add("hidden");
    };

    function renderMemberFilter() {
      const select = document.getElementById("filter-member");
      if (!select) return;
      const currentVal = select.value;
      select.innerHTML = `<option value="ALL">전체 팀원</option>` + state.members
        .map((m) => `<option value="${m.uid || m.id}">#${m.number} ${m.name}</option>`)
        .join("");
      select.value = state.members.some((m) => (m.uid || m.id) === currentVal) ? currentVal : "ALL";
    }

    window.renderFeed = function () {
      renderMemberFilter();
      const typeFilter = document.getElementById("filter-type").value;
      const memberFilter = document.getElementById("filter-member").value;
      const myUid = state.currentMember?.uid || state.currentMember?.id;

      const filtered = state.workouts.filter((w) => {
        const matchType = typeFilter === "ALL" || w.type === typeFilter;
        const matchMember = memberFilter === "ALL" || w.uid === memberFilter;
        return matchType && matchMember;
      });

      const container = document.getElementById("feed-list");
      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="col-span-full glass-card rounded-2xl p-10 text-center text-slate-400 text-sm">
            등록된 운동 인증 기록이 없습니다. '운동 인증하기' 탭에서 첫 기록을 남겨보세요!
          </div>`;
        return;
      }

      container.innerHTML = filtered.map((post) => {
        const cheersCount = (post.cheers || []).length;
        const cheeredByMe = (post.cheers || []).includes(myUid);
        const canDelete = post.uid === myUid;
        const commentsHtml = (post.comments || [])
          .map((c) => `<div class="text-xs text-slate-300"><span class="font-bold text-orange-300">${c.author}</span> ${c.text}</div>`)
          .join("");

        return `
          <article id="post-${post.id}" class="glass-card rounded-2xl p-4 space-y-3 border border-white/10">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-lg bg-orange-500/20 text-orange-300 text-xs font-black">#${post.memberNumber}</span>
                <span class="font-bold text-sm text-white">${post.memberName}</span>
                <span class="text-xs text-slate-400">· ${post.date}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-slate-800 text-xs font-bold text-amber-300">${post.type} · ${post.duration}분</span>
                ${canDelete ? `<button type="button" onclick="deletePost('${post.id}')" class="text-slate-500 hover:text-rose-400 text-xs">삭제</button>` : ""}
              </div>
            </div>

            <p class="text-sm text-slate-200 whitespace-pre-line">${post.note}</p>

            ${post.photoUrl ? `
              <img src="${post.photoUrl}" alt="운동 인증샷" onclick="openPhotoModal('${post.photoUrl}')"
                class="w-full h-56 object-cover rounded-xl cursor-zoom-in border border-white/10" />
            ` : ""}

            <div class="pt-2 border-t border-white/10 flex items-center justify-between">
              <button type="button" onclick="toggleCheer('${post.id}')"
                class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${cheeredByMe ? "bg-orange-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}">
                🔥 화이팅 (${cheersCount})
              </button>
              <span class="text-xs text-slate-400">댓글 ${(post.comments || []).length}개</span>
            </div>

            <div class="space-y-1.5 bg-slate-900/60 rounded-xl p-3">
              ${commentsHtml || `<div class="text-xs text-slate-500">첫 댓글을 남겨보세요.</div>`}
              <form onsubmit="addComment(event, '${post.id}')" class="flex gap-2 pt-1">
                <input id="comment-input-${post.id}" type="text" placeholder="응원 댓글 입력..."
                  class="flex-1 px-3 py-1.5 rounded-lg bg-slate-950/70 border border-white/10 text-xs text-white focus:outline-none focus:border-orange-500" />
                <button type="submit" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-orange-300">등록</button>
              </form>
            </div>
          </article>`;
      }).join("");
    };

    function getTeamSessionsInRange(monthsBack) {
      const cutoff = new Date();
      cutoff.setMonth(cutoff.getMonth() - monthsBack);
      const cutoffISO = cutoff.toISOString().slice(0, 10);

      const teamWorkouts = state.workouts.filter((w) => w.type === "팀운동" && w.date >= cutoffISO);
      const sessionDates = Array.from(new Set(teamWorkouts.map((w) => w.date))).sort();

      const stats = state.members.map((m) => {
        const uid = m.uid || m.id;
        const attendedDates = new Set(teamWorkouts.filter((w) => w.uid === uid).map((w) => w.date));
        const count = attendedDates.size;
        const rate = sessionDates.length > 0 ? Math.round((count / sessionDates.length) * 100) : 0;
        return {
          uid,
          name: m.name,
          number: m.number,
          count,
          totalSessions: sessionDates.length,
          rate
        };
      }).sort((a, b) => b.rate - a.rate || b.count - a.count || a.number - b.number);

      return { sessionDates, stats };
    }

    window.setPeriod = function (period) {
      state.activePeriod = period;
      renderRecords();
    };

    window.renderRecords = function () {
      const periods = [
        { key: "1M", label: "최근 1달", months: 1 },
        { key: "3M", label: "최근 3달", months: 3 },
        { key: "6M", label: "최근 6달", months: 6 },
        { key: "1Y", label: "최근 1년", months: 12 }
      ];

      document.getElementById("mvp-cards").innerHTML = periods.map((p) => {
        const { sessionDates, stats } = getTeamSessionsInRange(p.months);
        const top = stats[0];
        const mvpText = sessionDates.length === 0 || !top
          ? "기록 없음"
          : `#${top.number} ${top.name} (${top.rate}%)`;
        const subText = sessionDates.length === 0
          ? "팀운동 소집 기록 대기 중"
          : `팀운동 ${sessionDates.length}회 중 ${top.count}회 출석`;

        return `
          <div class="glass-card rounded-2xl p-4 border border-white/10">
            <div class="text-xs font-bold text-orange-400">${p.label} 출석왕 MVP</div>
            <div class="text-base font-black text-white mt-1 truncate">${mvpText}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${subText}</div>
          </div>`;
      }).join("");

      document.querySelectorAll(".period-btn").forEach((btn) => {
        const active = btn.dataset.period === state.activePeriod;
        btn.classList.toggle("bg-orange-500", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("text-slate-400", !active);
      });

      const currentP = periods.find((p) => p.key === state.activePeriod) || periods[0];
      const { sessionDates, stats } = getTeamSessionsInRange(currentP.months);

      document.getElementById("period-ranking-body").innerHTML = stats.length === 0
        ? `<tr><td colspan="4" class="py-4 text-center text-slate-400">등록된 팀원이 없습니다.</td></tr>`
        : stats.map((s, idx) => `
          <tr>
            <td class="py-2.5 pr-2 font-black ${idx === 0 ? "text-amber-400" : "text-slate-400"}">${idx + 1}위</td>
            <td class="py-2.5 px-2 font-semibold text-white">#${s.number} ${s.name}</td>
            <td class="py-2.5 px-2 text-slate-300">${s.count} / ${s.totalSessions}회</td>
            <td class="py-2.5 pl-2 text-right font-bold text-orange-400">${s.rate}%</td>
          </tr>`).join("");

      if (periodChartInstance) periodChartInstance.destroy();
      const pCtx = document.getElementById("periodAttendanceChart").getContext("2d");
      periodChartInstance = new Chart(pCtx, {
        type: "bar",
        data: {
          labels: stats.map((s) => `#${s.number} ${s.name}`),
          datasets: [{
            label: `${currentP.label} 참석률 (%)`,
            data: stats.map((s) => s.rate),
            backgroundColor: "#ff6b00",
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.06)" } },
            x: { ticks: { color: "#cbd5e1" }, grid: { display: false } }
          },
          plugins: { legend: { labels: { color: "#e2e8f0" } } }
        }
      });

      renderMonthSelector();
      renderMonthlyAttendance();
      renderDailyMatrix();
    };

    function renderMonthSelector() {
      const teamDates = state.workouts.filter((w) => w.type === "팀운동").map((w) => w.date.slice(0, 7));
      const months = Array.from(new Set([...teamDates, getTodayISO().slice(0, 7)])).sort().reverse();
      const sel = document.getElementById("month-selector");
      const prev = sel.value;
      sel.innerHTML = months.map((m) => `<option value="${m}">${m}</option>`).join("");
      sel.value = months.includes(prev) ? prev : months[0];
    }

    window.renderMonthlyAttendance = function () {
      const month = document.getElementById("month-selector").value || getTodayISO().slice(0, 7);
      const monthTeamWorkouts = state.workouts.filter((w) => w.type === "팀운동" && w.date.startsWith(month));
      const dates = Array.from(new Set(monthTeamWorkouts.map((w) => w.date)));

      document.getElementById("monthly-session-info").textContent = `${month} 팀운동 소집 ${dates.length}회 기준`;

      const rates = state.members.map((m) => {
        const uid = m.uid || m.id;
        const attended = new Set(monthTeamWorkouts.filter((w) => w.uid === uid).map((w) => w.date)).size;
        return dates.length > 0 ? Math.round((attended / dates.length) * 100) : 0;
      });

      if (monthlyChartInstance) monthlyChartInstance.destroy();
      const mCtx = document.getElementById("monthlyAttendanceChart").getContext("2d");
      monthlyChartInstance = new Chart(mCtx, {
        type: "bar",
        data: {
          labels: state.members.map((m) => `#${m.number} ${m.name}`),
          datasets: [{
            label: `${month} 참석률 (%)`,
            data: rates,
            backgroundColor: "#f5c518",
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.06)" } },
            x: { ticks: { color: "#cbd5e1" }, grid: { display: false } }
          },
          plugins: { legend: { labels: { color: "#e2e8f0" } } }
        }
      });
    };

    function renderDailyMatrix() {
      const container = document.getElementById("daily-matrix-container");
      const teamWorkouts = state.workouts.filter((w) => w.type === "팀운동");
      const dates = Array.from(new Set(teamWorkouts.map((w) => w.date))).sort().reverse();

      if (dates.length === 0 || state.members.length === 0) {
        container.innerHTML = `<div class="py-6 text-center text-xs text-slate-400">아직 '팀운동'으로 등록된 출석 기록이 없습니다.</div>`;
        return;
      }

      const headerCells = state.members
        .map((m) => `<th class="py-2 px-3 text-center whitespace-nowrap">#${m.number} ${m.name}</th>`)
        .join("");

      const rowsHtml = dates.map((d) => {
        const dayWorkouts = teamWorkouts.filter((w) => w.date === d);
        const cells = state.members.map((m) => {
          const uid = m.uid || m.id;
          const attended = dayWorkouts.some((w) => w.uid === uid);
          return `<td class="py-2.5 px-3 text-center font-black ${attended ? "text-emerald-400" : "text-slate-600"}">${attended ? "O" : "-"}</td>`;
        }).join("");
        return `<tr><td class="py-2.5 pr-4 font-bold text-slate-200 whitespace-nowrap">${d}</td>${cells}</tr>`;
      }).join("");

      container.innerHTML = `
        <table class="w-full text-xs border-collapse">
          <thead>
            <tr class="border-b border-white/10 text-slate-400">
              <th class="py-2 pr-4 text-left">날짜</th>
              ${headerCells}
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">${rowsHtml}</tbody>
        </table>`;
    }

    function renderAll() {
      renderFeed();
      if (state.activeTab === "records") {
        renderRecords();
      }
    }

    function subscribeFirestore() {
      onSnapshot(collection(db, "kgb_members"), (snap) => {
        state.members = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.number ?? 999) - (b.number ?? 999));
        renderAll();
      }, (err) => console.warn("멤버 구독 경고:", err));

      onSnapshot(collection(db, "kgb_workouts"), (snap) => {
        state.workouts = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        renderAll();
      }, (err) => console.warn("운동 기록 구독 경고:", err));
    }

    function initApp() {
      mountEmblems();
      document.getElementById("wo-date").value = getTodayISO();
      selectWorkoutType("농구");
      showCheckingAuth();
      subscribeFirestore();

      const bootTimer = setTimeout(() => {
        if (!state.currentMember && !state.firebaseUser) {
          showLoginBox("");
        }
      }, 1200);

      withTimeout(getRedirectResult(auth), 1200, null).catch(() => {});

      onAuthStateChanged(auth, async (user) => {
        clearTimeout(bootTimer);
        await resolveUserAfterAuth(user);
      });

      if (window.lucide) {
        window.lucide.createIcons();
      }
    }

    initApp();
  </script>
</body>
</html>

<!DOCTYPE html>
<html lang="ko" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KGB 농구팀 워크아웃 트래커 | KGB BASKETBALL</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <!-- Google Fonts: Inter & Noto Sans KR -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Noto+Sans+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'Noto Sans KR', 'sans-serif'],
                    },
                    colors: {
                        kgb: {
                            dark: '#0B132B',
                            surface: '#1C2541',
                            card: '#131D38',
                            orange: '#FF6B00',
                            gold: '#F5C518',
                            navy: '#0F2544',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        body {
            background-color: #0B132B;
            color: #F3F4F6;
            font-family: 'Inter', 'Noto Sans KR', sans-serif;
            -webkit-tap-highlight-color: transparent;
        }
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #0B132B;
        }
        ::-webkit-scrollbar-thumb {
            background: #2C3A63;
            border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #FF6B00;
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.25s ease-out forwards;
        }
        @keyframes highlightPulse {
            0% {
                box-shadow: 0 0 0 0 rgba(255, 107, 0, 0.85);
                border-color: #FF6B00;
            }
            50% {
                box-shadow: 0 0 28px 6px rgba(255, 107, 0, 0.45);
                border-color: #F5C518;
            }
            100% {
                box-shadow: 0 0 0 0 rgba(255, 107, 0, 0);
                border-color: #FF6B00;
            }
        }
        .post-highlight-glow {
            border-color: #FF6B00 !important;
            border-width: 2px !important;
            animation: highlightPulse 1.4s ease-in-out 2;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col bg-[#0B132B] text-gray-100 selection:bg-[#FF6B00] selection:text-white">

    <!-- 토스트 알림 컨테이너 -->
    <div id="toast-container" class="fixed bottom-20 md:bottom-6 right-4 z-[100] flex flex-col gap-2 pointer-events-none"></div>

    <!-- ===================================================================== -->
    <!-- 게시글 등록 완료 확인 팝업 모달 -->
    <!-- ===================================================================== -->
    <div id="post-success-modal" class="fixed inset-0 z-[98] hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-[#131D38] border-2 border-[#FF6B00]/80 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-orange-500/20 animate-fade-in">
            <div class="text-center mb-5">
                <div class="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto mb-3.5 shadow-lg shadow-emerald-500/15">
                    <i data-lucide="check-circle-2" class="w-9 h-9"></i>
                </div>
                <span class="inline-block px-3 py-0.5 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] text-[11px] font-extrabold mb-1.5">UPLOAD COMPLETE</span>
                <h3 class="text-xl font-black text-white">운동 인증 등록 완료!</h3>
                <p class="text-xs sm:text-sm text-gray-300 mt-1">게시글이 KGB 팀 피드에 정상적으로 올라갔습니다.</p>
            </div>

            <!-- 등록된 게시물 요약 박스 -->
            <div class="bg-[#0B132B] border border-slate-800 rounded-2xl p-4 space-y-2.5 text-xs mb-6">
                <div class="flex items-center justify-between">
                    <span class="text-gray-400">운동일 / 종류</span>
                    <span id="success-modal-meta" class="font-extrabold text-[#F5C518]">-</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-gray-400">운동 시간</span>
                    <span id="success-modal-duration" class="font-extrabold text-white">-</span>
                </div>
                <div class="pt-2 border-t border-slate-800/80">
                    <span class="block text-gray-400 mb-1">세부 운동 내용</span>
                    <p id="success-modal-detail" class="text-gray-200 font-medium line-clamp-2 break-all">-</p>
                </div>
            </div>

            <div class="space-y-2.5">
                <button onclick="confirmAndGoToTeamFeed()" class="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition cursor-pointer">
                    <i data-lucide="flame" class="w-4 h-4"></i>
                    <span>팀 피드에서 바로 확인하기</span>
                </button>
                <p id="success-auto-redirect-text" class="text-[11px] text-center text-gray-400">2초 후 자동으로 팀 피드로 이동합니다...</p>
            </div>
        </div>
    </div>

    <!-- 이미지 확대 모달 -->
    <div id="image-modal" class="fixed inset-0 z-[90] hidden bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onclick="closeImageModal()">
        <div class="relative max-w-3xl w-full flex flex-col items-center" onclick="event.stopPropagation()">
            <button onclick="closeImageModal()" class="self-end mb-3 p-2.5 rounded-full bg-[#1C2541] text-white hover:bg-[#FF6B00] transition cursor-pointer">
                <i data-lucide="x" class="w-5 h-5"></i>
            </button>
            <img id="modal-image" src="" alt="인증샷 확대" class="max-h-[75vh] w-auto rounded-2xl border border-slate-700 shadow-2xl object-contain">
            <p id="modal-caption" class="mt-3 text-sm text-gray-200 text-center bg-[#131D38]/90 px-4 py-2 rounded-xl border border-slate-700"></p>
        </div>
    </div>

    <!-- 확인 다이얼로그 모달 -->
    <div id="confirm-modal" class="fixed inset-0 z-[95] hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-[#131D38] border border-slate-700 rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-fade-in">
            <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-[#FF6B00]/20 text-[#FF6B00] flex items-center justify-center">
                    <i data-lucide="alert-triangle" class="w-5 h-5"></i>
                </div>
                <h3 id="confirm-title" class="text-lg font-bold text-white">확인</h3>
            </div>
            <p id="confirm-message" class="text-sm text-gray-300 mb-6 leading-relaxed"></p>
            <div class="flex gap-2.5 justify-end">
                <button onclick="closeConfirmModal(false)" class="px-4 py-2.5 rounded-xl bg-[#1C2541] hover:bg-slate-700 text-gray-300 text-sm font-semibold transition cursor-pointer">취소</button>
                <button onclick="closeConfirmModal(true)" class="px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white text-sm font-bold transition shadow-lg shadow-orange-500/20 cursor-pointer">확인</button>
            </div>
        </div>
    </div>

    <!-- ===================================================================== -->
    <!-- 1. Google 로그인 게이트 화면 (샘플 계정/폴백 없음) -->
    <!-- ===================================================================== -->
    <section id="login-screen" class="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div class="absolute -top-32 -left-32 w-96 h-96 bg-[#FF6B00]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-[#F5C518]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div class="max-w-md w-full bg-[#131D38]/95 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 sm:p-8 shadow-2xl relative z-10 animate-fade-in">
            <!-- KGB BASKETBALL 방패 엠블럼 SVG -->
            <div class="text-center mb-6">
                <div class="w-28 h-28 mx-auto rounded-3xl overflow-hidden bg-[#F5C518] border-2 border-amber-300/80 flex items-center justify-center shadow-xl shadow-amber-500/25 mb-4">
                    <svg viewBox="0 0 200 200" class="w-full h-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KGB BASKETBALL 엠블럼">
                        <rect width="200" height="200" fill="#F5C518"/>
                        <g fill="#0F2544" opacity="0.93">
                            <circle cx="48" cy="52" r="18"/>
                            <circle cx="35" cy="68" r="11"/>
                            <circle cx="62" cy="38" r="9"/>
                            <circle cx="28" cy="50" r="5"/>
                            <circle cx="72" cy="30" r="4"/>
                            <circle cx="42" cy="84" r="6"/>
                            <circle cx="152" cy="148" r="19"/>
                            <circle cx="166" cy="132" r="11"/>
                            <circle cx="138" cy="162" r="10"/>
                            <circle cx="174" cy="154" r="6"/>
                            <circle cx="128" cy="172" r="5"/>
                            <circle cx="158" cy="116" r="5"/>
                            <path d="M26 60 Q45 30 78 34 Q55 56 32 76 Z"/>
                            <path d="M174 140 Q155 170 122 166 Q145 144 168 124 Z"/>
                        </g>
                        <path d="M100 18 L162 42 L162 104 C162 144 134 170 100 184 C66 170 38 144 38 104 L38 42 Z" fill="#0F2544" stroke="#FFFFFF" stroke-width="2.5"/>
                        <path d="M100 25 L154 46 L154 92 L46 92 L46 46 Z" fill="#FFFFFF"/>
                        <g fill="#F5C518" stroke="#0F2544" stroke-width="3" stroke-linejoin="round" font-family="Inter, Arial Black, sans-serif" font-weight="900">
                            <text x="100" y="80" font-size="38" text-anchor="middle" letter-spacing="1">KGB</text>
                        </g>
                        <path d="M50 112 L150 112 C148 140 126 160 100 170 C74 160 52 140 50 112 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2"/>
                        <g stroke="#0F2544" stroke-width="3" fill="none">
                            <line x1="100" y1="112" x2="100" y2="170"/>
                            <path d="M68 112 C72 134 74 148 66 156"/>
                            <path d="M132 112 C128 134 126 148 134 156"/>
                            <path d="M52 135 Q100 144 148 135"/>
                        </g>
                        <rect x="28" y="90" width="144" height="23" rx="4" fill="#0F2544" stroke="#FFFFFF" stroke-width="2"/>
                        <text x="100" y="105.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="11.5" text-anchor="middle" letter-spacing="2.8">BASKETBALL</text>
                        <polygon points="100,171 102.2,176.2 107.8,176.6 103.5,180.2 104.8,185.6 100,182.6 95.2,185.6 96.5,180.2 92.2,176.6 97.8,176.2" fill="#F5C518"/>
                    </svg>
                </div>

                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-2">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Firebase 실시간 클라우드 (kgb-66349)
                </div>
                <h1 class="text-2xl sm:text-3xl font-black tracking-tight text-white">KGB WORKOUT</h1>
                <p class="text-sm text-gray-400 mt-1.5">Google 계정으로 한 번만 로그인하면<br>자동 로그인으로 팀 운동 출석과 개인 훈련을 공유합니다.</p>
            </div>

            <!-- 자동 로그인 세션 확인 스피너 -->
            <div id="auth-checking-box" class="py-5 text-center">
                <div class="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mx-auto mb-2.5"></div>
                <p class="text-xs text-gray-300 font-medium">Google 자동 로그인 상태를 확인하고 있습니다...</p>
            </div>

            <!-- Google 로그인 버튼 영역 -->
            <div id="google-login-controls" class="space-y-4">
                <button id="google-signin-btn" onclick="handleGoogleLogin()" class="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-gray-100 active:scale-[0.99] text-gray-900 font-bold text-sm sm:text-base flex items-center justify-center gap-3 shadow-xl transition cursor-pointer">
                    <svg class="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
                        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
                    </svg>
                    <span>Google 계정으로 로그인</span>
                </button>

                <div class="flex items-center justify-between text-xs text-gray-400 px-1">
                    <span class="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <i data-lucide="shield-check" class="w-4 h-4"></i>
                        1회 로그인 후 자동 로그인 유지
                    </span>
                    <span class="text-emerald-400 font-semibold">실시간 DB 연결됨</span>
                </div>

                <!-- 승인되지 않은 도메인 또는 팝업 차단 안내 박스 -->
                <div id="auth-error-box" class="hidden p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-left space-y-2.5 animate-fade-in">
                    <div class="flex items-center gap-2 text-red-400 font-extrabold text-xs sm:text-sm">
                        <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
                        <span id="auth-error-title">Google 로그인 안내</span>
                    </div>
                    <p id="auth-error-desc" class="text-xs text-gray-200 leading-relaxed"></p>
                    <div id="unauthorized-domain-copy-box" class="hidden bg-[#0B132B] border border-slate-700 rounded-xl p-2.5 flex items-center justify-between gap-2">
                        <code id="current-hostname-code" class="text-xs text-[#F5C518] font-mono truncate"></code>
                        <button type="button" onclick="copyCurrentHostname()" class="px-2.5 py-1 rounded-lg bg-[#1C2541] hover:bg-[#FF6B00] text-white text-[11px] font-bold shrink-0 transition cursor-pointer">
                            도메인 복사
                        </button>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-1">
                        <button type="button" onclick="handleGoogleRedirectLogin()" class="px-3 py-2 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white text-xs font-bold transition cursor-pointer">
                            리다이렉트 방식으로 재시도
                        </button>
                        <button type="button" onclick="clearBrowserCache()" class="px-3 py-2 rounded-xl bg-[#1C2541] hover:bg-slate-700 text-gray-200 text-xs font-semibold transition cursor-pointer">
                            이전 캐시 초기화
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ===================================================================== -->
    <!-- 2. 최초 Google 로그인 시 KGB 로스터 온보딩 화면 -->
    <!-- ===================================================================== -->
    <section id="onboarding-screen" class="hidden min-h-screen flex items-center justify-center p-4">
        <div class="max-w-lg w-full bg-[#131D38] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl animate-fade-in">
            <div class="flex items-center gap-3 mb-5 pb-4 border-b border-slate-800">
                <img id="onboarding-google-avatar" src="https://placehold.co/80x80/ff6b00/ffffff?text=G" alt="Google 프로필" class="w-12 h-12 rounded-full border-2 border-[#FF6B00] object-cover">
                <div class="min-w-0 flex-1">
                    <span class="text-xs font-bold text-[#FF6B00]">Google 계정 인증 완료</span>
                    <h2 id="onboarding-google-name" class="text-base font-bold text-white truncate">팀원님 환영합니다!</h2>
                    <p id="onboarding-google-email" class="text-xs text-gray-400 truncate"></p>
                </div>
                <button onclick="handleLogout()" class="text-xs text-gray-400 hover:text-red-400 underline shrink-0 cursor-pointer">계정 변경</button>
            </div>

            <h3 class="text-lg font-extrabold text-white mb-1">KGB 로스터 합류 (최초 1회)</h3>
            <p class="text-xs text-gray-400 mb-5">본인의 이름, 등번호, 주 포지션을 입력해 KGB 농구팀 로스터에 등록하고 시작하세요.</p>

            <form id="onboarding-new-form" onsubmit="handleCreateNewPlayerProfile(event)" class="space-y-4">
                <div class="grid grid-cols-3 gap-3">
                    <div class="col-span-2">
                        <label class="block text-xs font-semibold text-gray-400 mb-1">이름 *</label>
                        <input type="text" id="new-player-name" required placeholder="예: 홍길동" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FF6B00]">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-400 mb-1">등번호 *</label>
                        <input type="number" id="new-player-number" required min="0" max="99" placeholder="23" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FF6B00]">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-gray-400 mb-1">주 포지션 *</label>
                    <select id="new-player-position" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FF6B00]">
                        <option value="포인트가드 (PG)">포인트가드 (PG)</option>
                        <option value="슈팅가드 (SG)">슈팅가드 (SG)</option>
                        <option value="스몰포워드 (SF)">스몰포워드 (SF)</option>
                        <option value="파워포워드 (PF)">파워포워드 (PF)</option>
                        <option value="센터 (C)">센터 (C)</option>
                        <option value="올라운더">올라운더</option>
                    </select>
                </div>
                <button id="onboarding-submit-btn" type="submit" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition cursor-pointer">
                    로스터 합류 및 시작하기
                </button>
            </form>
        </div>
    </section>

    <!-- ===================================================================== -->
    <!-- 3. 메인 애플리케이션 화면 -->
    <!-- ===================================================================== -->
    <div id="main-app" class="hidden flex-1 flex flex-col">
        <!-- 상단 고정 헤더 -->
        <header class="sticky top-0 z-40 bg-[#0B132B]/90 backdrop-blur-md border-b border-slate-800">
            <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
                <!-- 좌측: KGB 방패 엠블럼 & 타이틀 -->
                <div class="flex items-center gap-3 cursor-pointer" onclick="switchTab('feed')">
                    <div class="w-11 h-11 rounded-xl overflow-hidden bg-[#F5C518] border border-amber-300/80 flex items-center justify-center shadow-md shadow-amber-500/20 shrink-0">
                        <svg viewBox="0 0 200 200" class="w-full h-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KGB BASKETBALL 엠블럼">
                            <rect width="200" height="200" fill="#F5C518"/>
                            <g fill="#0F2544" opacity="0.93">
                                <circle cx="48" cy="52" r="18"/>
                                <circle cx="35" cy="68" r="11"/>
                                <circle cx="62" cy="38" r="9"/>
                                <circle cx="152" cy="148" r="19"/>
                                <circle cx="166" cy="132" r="11"/>
                                <circle cx="138" cy="162" r="10"/>
                                <path d="M26 60 Q45 30 78 34 Q55 56 32 76 Z"/>
                                <path d="M174 140 Q155 170 122 166 Q145 144 168 124 Z"/>
                            </g>
                            <path d="M100 18 L162 42 L162 104 C162 144 134 170 100 184 C66 170 38 144 38 104 L38 42 Z" fill="#0F2544" stroke="#FFFFFF" stroke-width="2.5"/>
                            <path d="M100 25 L154 46 L154 92 L46 92 L46 46 Z" fill="#FFFFFF"/>
                            <g fill="#F5C518" stroke="#0F2544" stroke-width="3" stroke-linejoin="round" font-family="Inter, Arial Black, sans-serif" font-weight="900">
                                <text x="100" y="80" font-size="38" text-anchor="middle" letter-spacing="1">KGB</text>
                            </g>
                            <path d="M50 112 L150 112 C148 140 126 160 100 170 C74 160 52 140 50 112 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2"/>
                            <g stroke="#0F2544" stroke-width="3" fill="none">
                                <line x1="100" y1="112" x2="100" y2="170"/>
                                <path d="M68 112 C72 134 74 148 66 156"/>
                                <path d="M132 112 C128 134 126 148 134 156"/>
                                <path d="M52 135 Q100 144 148 135"/>
                            </g>
                            <rect x="28" y="90" width="144" height="23" rx="4" fill="#0F2544" stroke="#FFFFFF" stroke-width="2"/>
                            <text x="100" y="105.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="11.5" text-anchor="middle" letter-spacing="2.8">BASKETBALL</text>
                            <polygon points="100,171 102.2,176.2 107.8,176.6 103.5,180.2 104.8,185.6 100,182.6 95.2,185.6 96.5,180.2 92.2,176.6 97.8,176.2" fill="#F5C518"/>
                        </svg>
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="text-lg sm:text-xl font-black tracking-tight text-white">KGB</span>
                            <span class="hidden sm:inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/30">BASKETBALL</span>
                        </div>
                        <p class="text-[11px] text-emerald-400 hidden sm:flex items-center gap-1 font-semibold">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Firebase 실시간 연결됨 (kgb-66349)
                        </p>
                    </div>
                </div>

                <!-- 중앙: 데스크톱 내비게이션 탭 ('팀 피드', '팀 운동 기록', '운동 인증하기') -->
                <nav class="hidden md:flex items-center bg-[#131D38] p-1 rounded-2xl border border-slate-800">
                    <button onclick="switchTab('feed')" data-tab="feed" class="nav-tab-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer">
                        <i data-lucide="flame" class="w-4 h-4"></i>
                        팀 피드
                    </button>
                    <button onclick="switchTab('records')" data-tab="records" class="nav-tab-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer">
                        <i data-lucide="calendar-check" class="w-4 h-4"></i>
                        팀 운동 기록
                    </button>
                    <button onclick="switchTab('log')" data-tab="log" class="nav-tab-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer">
                        <i data-lucide="plus-circle" class="w-4 h-4"></i>
                        운동 인증하기
                    </button>
                </nav>

                <!-- 우측: 로그인 사용자 프로필 & 로그아웃 -->
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-2 bg-[#131D38] border border-slate-800 pl-2 pr-3 py-1.5 rounded-full">
                        <img id="header-user-avatar" src="" alt="프로필" class="w-7 h-7 rounded-full object-cover border border-[#FF6B00]/60">
                        <div class="text-left leading-tight">
                            <div class="flex items-center gap-1">
                                <span id="header-user-number" class="text-[11px] font-black text-[#FF6B00]">#0</span>
                                <span id="header-user-name" class="text-xs font-bold text-white">팀원</span>
                            </div>
                            <span class="block text-[9px] text-emerald-400 font-semibold">자동로그인 중</span>
                        </div>
                    </div>
                    <button onclick="handleLogout()" title="로그아웃" class="p-2 rounded-xl bg-[#131D38] hover:bg-red-500/20 border border-slate-800 hover:border-red-500/40 text-gray-400 hover:text-red-400 transition cursor-pointer">
                        <i data-lucide="log-out" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </header>

        <!-- 메인 콘텐츠 영역 -->
        <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-24 md:pb-10">

            <!-- =============================================================== -->
            <!-- 탭 1: 팀 피드 -->
            <!-- =============================================================== -->
            <section id="tab-feed" class="space-y-5 animate-fade-in">
                <div class="bg-[#131D38] border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 class="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full bg-[#FF6B00]"></span>
                            KGB 실시간 워크아웃 피드
                        </h2>
                        <p class="text-xs sm:text-sm text-gray-400 mt-0.5">개인 훈련부터 <span class="text-[#F5C518] font-bold">팀운동 출석 인증</span>까지 모든 팀원의 운동 기록이 실시간 동기화됩니다.</p>
                    </div>
                    <button onclick="switchTab('log')" class="px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition shrink-0 cursor-pointer">
                        <i data-lucide="camera" class="w-4 h-4"></i>
                        오늘 운동 인증하기
                    </button>
                </div>

                <!-- 종목별 & 팀원별 필터 바 -->
                <div class="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
                    <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        <button onclick="setCategoryFilter('ALL')" data-cat="ALL" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">전체</button>
                        <button onclick="setCategoryFilter('팀운동')" data-cat="팀운동" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">🏆 팀운동</button>
                        <button onclick="setCategoryFilter('농구')" data-cat="농구" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">🏀 농구</button>
                        <button onclick="setCategoryFilter('헬스')" data-cat="헬스" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">🏋️ 헬스</button>
                        <button onclick="setCategoryFilter('러닝')" data-cat="러닝" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">🏃 러닝</button>
                        <button onclick="setCategoryFilter('기타')" data-cat="기타" class="cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer">⚡ 기타</button>
                    </div>

                    <div class="flex items-center gap-2">
                        <i data-lucide="users" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <select id="member-filter-select" onchange="setMemberFilter(this.value)" class="w-full sm:w-44 px-3 py-2 rounded-xl bg-[#131D38] border border-slate-700 text-xs font-semibold text-gray-200 focus:outline-none focus:border-[#FF6B00]">
                            <option value="ALL">전체 팀원 보기</option>
                        </select>
                    </div>
                </div>

                <!-- 피드 카드 리스트 -->
                <div id="feed-list" class="grid grid-cols-1 md:grid-cols-2 gap-5"></div>
            </section>

            <!-- =============================================================== -->
            <!-- 탭 2: 팀 운동 기록 (팀운동 출석부 & 기간별 참석률 MVP) -->
            <!-- =============================================================== -->
            <section id="tab-records" class="hidden space-y-6 animate-fade-in">
                <div class="bg-[#131D38] border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5C518]/15 border border-[#F5C518]/30 text-[#F5C518] text-[11px] font-extrabold mb-1.5">
                            🏆 TEAM WORKOUT ATTENDANCE
                        </div>
                        <h2 class="text-lg sm:text-xl font-black text-white">KGB 팀 운동 기록 & 출석률 현황</h2>
                        <p class="text-xs sm:text-sm text-gray-400 mt-0.5">운동 종류가 <span class="text-[#F5C518] font-bold">'팀운동'</span>으로 등록된 기록을 기준으로 날짜별 출석과 기간별 최고 참석률(출석왕 MVP)을 집계합니다.</p>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <div class="px-3.5 py-2 rounded-xl bg-[#0B132B] border border-slate-800 text-right">
                            <span class="block text-[10px] text-gray-400">총 팀운동 소집일</span>
                            <span id="total-team-sessions-badge" class="text-base font-black text-[#FF6B00]">0일</span>
                        </div>
                        <button onclick="openTeamWorkoutLog()" class="px-3.5 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/20 transition cursor-pointer">
                            <i data-lucide="plus" class="w-4 h-4"></i>
                            팀운동 출석 인증
                        </button>
                    </div>
                </div>

                <!-- 1) 최근 1달 / 3달 / 6달 / 1년 최고 참석률 1위(출석왕 MVP) 카드 -->
                <div>
                    <h3 class="text-sm font-extrabold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <i data-lucide="crown" class="w-4 h-4 text-[#F5C518]"></i>
                        기간별 최고 참석률 1위 (출석왕 MVP)
                    </h3>
                    <div id="period-mvp-cards" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"></div>
                </div>

                <!-- 2) 기간 선택 탭별 전체 팀원 참석률 순위 & 비교 그래프 -->
                <div class="bg-[#131D38] border border-slate-800 rounded-2xl p-5 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                        <div>
                            <h3 class="text-base sm:text-lg font-extrabold text-white">기간별 팀원 참석률 랭킹</h3>
                            <p id="period-range-subtitle" class="text-xs text-gray-400 mt-0.5">선택한 기간 내 팀운동 소집일 대비 개인 출석 비율입니다.</p>
                        </div>
                        <div class="inline-flex bg-[#0B132B] p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
                            <button onclick="setAttendancePeriod(30)" data-days="30" class="period-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer">최근 1달</button>
                            <button onclick="setAttendancePeriod(90)" data-days="90" class="period-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer">최근 3달</button>
                            <button onclick="setAttendancePeriod(180)" data-days="180" class="period-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer">최근 6달</button>
                            <button onclick="setAttendancePeriod(365)" data-days="365" class="period-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer">최근 1년</button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 items-center">
                        <div class="lg:col-span-2 h-60 w-full bg-[#0B132B]/70 rounded-2xl p-4 border border-slate-800/80">
                            <canvas id="periodAttendanceChart"></canvas>
                        </div>

                        <div class="lg:col-span-3 overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-[#0B132B]/90 text-gray-400 text-xs border-b border-slate-800">
                                        <th class="py-3 px-3.5 font-bold">순위</th>
                                        <th class="py-3 px-3.5 font-bold">선수</th>
                                        <th class="py-3 px-3.5 font-bold text-right">출석 / 소집</th>
                                        <th class="py-3 px-3.5 font-bold text-right">참석률</th>
                                        <th class="py-3 px-3.5 font-bold w-32">달성 게이지</th>
                                    </tr>
                                </thead>
                                <tbody id="period-ranking-tbody" class="divide-y divide-slate-800/80 text-sm"></tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- 3) 월간 참석률 현황 -->
                <div class="bg-[#131D38] border border-slate-800 rounded-2xl p-5 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                        <div>
                            <h3 class="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                                <i data-lucide="calendar-days" class="w-5 h-5 text-[#FF6B00]"></i>
                                월간 팀운동 참석률 현황
                            </h3>
                            <p id="monthly-summary-subtitle" class="text-xs text-gray-400 mt-0.5">선택한 월의 팀운동 출석 현황입니다.</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <label for="month-filter-select" class="text-xs font-bold text-gray-400">조회 월:</label>
                            <select id="month-filter-select" onchange="setSelectedMonth(this.value)" class="px-3.5 py-2 rounded-xl bg-[#0B132B] border border-slate-700 text-xs font-bold text-white focus:outline-none focus:border-[#FF6B00]"></select>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 items-center">
                        <div class="lg:col-span-3 h-56 w-full bg-[#0B132B]/70 rounded-2xl p-4 border border-slate-800/80">
                            <canvas id="monthlyAttendanceChart"></canvas>
                        </div>
                        <div id="monthly-member-cards" class="lg:col-span-2 space-y-2.5"></div>
                    </div>
                </div>

                <!-- 4) 날짜별 전체 팀원 출석 현황표 -->
                <div class="bg-[#131D38] border border-slate-800 rounded-2xl overflow-hidden">
                    <div class="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <h3 class="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                                <i data-lucide="clipboard-check" class="w-5 h-5 text-emerald-400"></i>
                                날짜별 팀운동 출석부 (전체 기록)
                            </h3>
                            <p class="text-xs text-gray-400 mt-0.5">'팀운동'으로 등록된 모든 날짜별 팀원 출석(<span class="text-emerald-400 font-bold">O</span>) 및 미참석(<span class="text-gray-500 font-bold">-</span>) 기록입니다.</p>
                        </div>
                        <span id="attendance-matrix-count" class="text-xs font-bold px-3 py-1 rounded-full bg-[#0B132B] border border-slate-700 text-gray-300 self-start sm:self-auto">총 0회 팀운동</span>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead id="attendance-matrix-thead"></thead>
                            <tbody id="attendance-matrix-tbody" class="divide-y divide-slate-800/80 text-sm"></tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- =============================================================== -->
            <!-- 탭 3: 운동 인증하기 (모바일 최적화 폼) -->
            <!-- =============================================================== -->
            <section id="tab-log" class="hidden max-w-2xl mx-auto animate-fade-in">
                <div class="bg-[#131D38] border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-xl">
                    <div class="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                        <div class="w-11 h-11 rounded-2xl bg-[#FF6B00]/20 text-[#FF6B00] flex items-center justify-center">
                            <i data-lucide="dumbbell" class="w-6 h-6"></i>
                        </div>
                        <div>
                            <h2 class="text-lg sm:text-xl font-extrabold text-white">운동 인증 등록</h2>
                            <p class="text-xs text-gray-400">작성자: <span id="form-author-display" class="text-[#FF6B00] font-bold">#0 팀원</span> (자동 고정)</p>
                        </div>
                    </div>

                    <form id="workout-form" onsubmit="handleWorkoutSubmit(event)" class="space-y-5">
                        <!-- 운동일 & 운동 시간 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold text-gray-300 mb-1.5">운동일 *</label>
                                <input type="date" id="workout-date" required class="w-full px-4 py-3 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FF6B00]">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-gray-300 mb-1.5">운동 시간 (분) *</label>
                                <div class="flex gap-2">
                                    <input type="number" id="workout-duration" required min="5" max="600" value="60" class="w-full px-4 py-3 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-[#FF6B00]">
                                    <div class="flex gap-1 shrink-0">
                                        <button type="button" onclick="setDurationPreset(30)" class="px-2.5 py-2 rounded-xl bg-[#1C2541] hover:bg-slate-700 text-xs font-bold text-gray-300 cursor-pointer">30분</button>
                                        <button type="button" onclick="setDurationPreset(60)" class="px-2.5 py-2 rounded-xl bg-[#1C2541] hover:bg-slate-700 text-xs font-bold text-gray-300 cursor-pointer">60분</button>
                                        <button type="button" onclick="setDurationPreset(120)" class="px-2.5 py-2 rounded-xl bg-[#1C2541] hover:bg-slate-700 text-xs font-bold text-gray-300 cursor-pointer">120분</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 운동 종류 선택 버튼 -->
                        <div>
                            <label class="block text-xs font-bold text-gray-300 mb-2">운동 종류 *</label>
                            <input type="hidden" id="workout-category" value="농구">
                            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                <button type="button" onclick="selectWorkoutCategory('농구')" data-wcat="농구" class="wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                    🏀 농구
                                </button>
                                <button type="button" onclick="selectWorkoutCategory('헬스')" data-wcat="헬스" class="wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                    🏋️ 헬스
                                </button>
                                <button type="button" onclick="selectWorkoutCategory('러닝')" data-wcat="러닝" class="wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                    🏃 러닝
                                </button>
                                <button type="button" onclick="selectWorkoutCategory('팀운동')" data-wcat="팀운동" class="wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                    🏆 팀운동
                                </button>
                                <button type="button" onclick="selectWorkoutCategory('기타')" data-wcat="기타" class="wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition col-span-2 sm:col-span-1 cursor-pointer">
                                    ⚡ 기타
                                </button>
                            </div>

                            <!-- '팀운동' 선택 시 출석부 연동 안내 배너 -->
                            <div id="team-workout-notice" class="hidden mt-3 p-3 rounded-xl bg-[#F5C518]/15 border border-[#F5C518]/40 text-xs text-[#F5C518] flex items-start gap-2 animate-fade-in">
                                <i data-lucide="calendar-check" class="w-4 h-4 shrink-0 mt-0.5"></i>
                                <div>
                                    <span class="font-extrabold">팀운동 출석 자동 반영 안내:</span>
                                    <span class="text-amber-100/90"> '팀운동'으로 등록하면 <strong>[팀 운동 기록]</strong> 탭의 해당 날짜 출석부에 본인 출석(O)이 자동 기록되며, 월간 및 1달·3달·6달·1년 참석률 통계에 즉시 반영됩니다.</span>
                                </div>
                            </div>
                        </div>

                        <!-- 세부 운동 내용 -->
                        <div>
                            <label class="block text-xs font-bold text-gray-300 mb-1.5">세부 운동 내용 *</label>
                            <textarea id="workout-detail" rows="3" required placeholder="예: 정기 팀운동 참석 - 풀코트 5:5 자체 청백전 및 속공 훈련" class="w-full px-4 py-3 rounded-xl bg-[#0B132B] border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FF6B00] leading-relaxed"></textarea>
                        </div>

                        <!-- 인증샷 첨부 영역 -->
                        <div>
                            <label class="block text-xs font-bold text-gray-300 mb-2">인증샷 첨부 *</label>
                            <label for="workout-photo-input" class="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-700 hover:border-[#FF6B00] bg-[#0B132B]/70 p-4 text-center transition">
                                <input type="file" id="workout-photo-input" accept="image/*" class="hidden" onchange="handlePhotoUpload(event)">
                                <div id="photo-placeholder" class="py-5">
                                    <div class="w-12 h-12 rounded-2xl bg-[#1C2541] text-[#FF6B00] flex items-center justify-center mx-auto mb-2.5">
                                        <i data-lucide="camera" class="w-6 h-6"></i>
                                    </div>
                                    <p class="text-sm font-bold text-gray-200">터치하여 인증샷 촬영 또는 앨범 선택</p>
                                    <p class="text-xs text-gray-500 mt-1">체육관 인증샷, 웨이트·러닝 기록 사진 등을 첨부해 주세요</p>
                                </div>
                                <div id="photo-preview-wrapper" class="hidden relative">
                                    <img id="photo-preview-img" src="" alt="인증샷 미리보기" class="max-h-64 w-auto mx-auto rounded-xl object-contain shadow-lg">
                                    <span class="inline-block mt-2.5 text-xs text-[#FF6B00] font-semibold">다른 사진으로 변경하려면 터치하세요</span>
                                </div>
                            </label>
                        </div>

                        <button id="workout-submit-btn" type="submit" class="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-60 text-white font-black text-base shadow-xl shadow-orange-500/25 transition flex items-center justify-center gap-2 cursor-pointer">
                            <i data-lucide="check-circle" class="w-5 h-5"></i>
                            <span>KGB 팀 피드에 인증 올리기</span>
                        </button>
                    </form>
                </div>
            </section>
        </main>

        <!-- 모바일 하단 고정 탭 바 -->
        <nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B132B]/95 backdrop-blur-lg border-t border-slate-800 grid grid-cols-3 h-16">
            <button onclick="switchTab('feed')" data-tab="feed" class="mobile-nav-btn flex flex-col items-center justify-center gap-1 text-xs font-bold transition cursor-pointer">
                <i data-lucide="flame" class="w-5 h-5"></i>
                <span>팀 피드</span>
            </button>
            <button onclick="switchTab('log')" data-tab="log" class="mobile-nav-btn flex flex-col items-center justify-center gap-1 text-xs font-bold transition cursor-pointer">
                <div class="w-10 h-10 -mt-4 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center shadow-lg shadow-orange-500/30 border-2 border-[#0B132B]">
                    <i data-lucide="plus" class="w-6 h-6"></i>
                </div>
                <span class="text-[#FF6B00]">운동 인증</span>
            </button>
            <button onclick="switchTab('records')" data-tab="records" class="mobile-nav-btn flex flex-col items-center justify-center gap-1 text-xs font-bold transition cursor-pointer">
                <i data-lucide="calendar-check" class="w-5 h-5"></i>
                <span>팀 운동 기록</span>
            </button>
        </nav>
    </div>

    <!-- ===================================================================== -->
    <!-- Firebase SDK v13.4.0 & 애플리케이션 스크립트 -->
    <!-- ===================================================================== -->
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
        import {
            getAuth,
            GoogleAuthProvider,
            signInWithPopup,
            signInWithRedirect,
            getRedirectResult,
            setPersistence,
            browserLocalPersistence,
            onAuthStateChanged,
            signOut
        } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
        import {
            getFirestore,
            collection,
            doc,
            setDoc,
            addDoc,
            updateDoc,
            deleteDoc,
            onSnapshot,
            query,
            orderBy,
            serverTimestamp,
            arrayUnion,
            arrayRemove
        } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

        // =========================================================================
        // 1. Firebase 설정 및 최상위 초기화 (auth, db, appState, 유틸리티 선행 정의)
        // =========================================================================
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

        const appState = {
            currentGoogleUser: null,
            currentPlayer: null,
            members: [],
            workouts: [],
            activeTab: 'feed',
            categoryFilter: 'ALL',
            memberFilter: 'ALL',
            selectedPeriodDays: 30,
            selectedMonth: '',
            uploadedImageDataUrl: '',
            isSubmitting: false,
            highlightedWorkoutId: null,
            successModalTimer: null,
            unsubMembers: null,
            unsubWorkouts: null,
            charts: {
                periodBar: null,
                monthlyHorizontal: null
            }
        };

        function getDateOffset(daysAgo = 0) {
            const d = new Date();
            d.setDate(d.getDate() - daysAgo);
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        }

        function cleanLegacyLocalStorage() {
            try {
                const legacyKeys = [
                    'kgb_workout_members_v1',
                    'kgb_workout_logs_v1',
                    'kgb_current_player_v1',
                    'kgb_workout_members_v2',
                    'kgb_workout_logs_v2',
                    'kgb_current_player_v2',
                    'kgb_workout_members_v3',
                    'kgb_workout_logs_v3',
                    'kgb_current_player_v3',
                    'kgb_workout_members',
                    'kgb_workout_logs',
                    'kgb_current_player'
                ];
                legacyKeys.forEach((key) => localStorage.removeItem(key));
            } catch (e) {
                console.warn('로컬 스토리지 정리 중 참고:', e);
            }
        }

        // =========================================================================
        // 2. Firebase 인증 초기화 & 자동 로그인 복원 (2.5초 안전 타임아웃 적용)
        // =========================================================================
        function revealLoginControls() {
            const checkingBox = document.getElementById('auth-checking-box');
            const controls = document.getElementById('google-login-controls');
            if (checkingBox) checkingBox.classList.add('hidden');
            if (controls) controls.classList.remove('hidden');
            lucide.createIcons();
        }

        async function initApp() {
            cleanLegacyLocalStorage();

            const dateInput = document.getElementById('workout-date');
            if (dateInput) dateInput.value = getDateOffset(0);

            // 어떤 환경에서도 2.5초 이상 로그인 버튼이 가려지지 않도록 안전 타임아웃 보장
            const authBootFallbackTimer = setTimeout(() => {
                if (!auth.currentUser) {
                    revealLoginControls();
                }
            }, 2500);

            try {
                await withTimeout(setPersistence(auth, browserLocalPersistence), 2000);
            } catch (e) {
                console.warn('Persistence 설정 참고:', e);
            }

            try {
                await withTimeout(getRedirectResult(auth), 2000);
            } catch (redirectErr) {
                if (redirectErr?.code) {
                    showAuthError(redirectErr.code);
                }
            }

            onAuthStateChanged(auth, (user) => {
                clearTimeout(authBootFallbackTimer);
                revealLoginControls();
                if (user) {
                    appState.currentGoogleUser = user;
                    startRealtimeSync(user);
                } else {
                    stopRealtimeSync();
                    appState.currentGoogleUser = null;
                    appState.currentPlayer = null;
                    document.getElementById('onboarding-screen').classList.add('hidden');
                    document.getElementById('main-app').classList.add('hidden');
                    document.getElementById('login-screen').classList.remove('hidden');
                    lucide.createIcons();
                }
            });
        }

        function startRealtimeSync(user) {
            stopRealtimeSync();

            const membersCol = collection(db, 'kgb_members');
            const workoutsQuery = query(collection(db, 'kgb_workouts'), orderBy('createdAt', 'desc'));

            appState.unsubMembers = onSnapshot(membersCol, (snapshot) => {
                const list = [];
                snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
                appState.members = list.sort((a, b) => Number(a.number) - Number(b.number));

                const myProfile = appState.members.find(m => m.id === user.uid || m.googleUid === user.uid);
                if (myProfile) {
                    appState.currentPlayer = myProfile;
                    enterMainApp();
                } else {
                    showOnboardingScreen(user);
                }
            }, (err) => {
                console.error('kgb_members 동기화 오류:', err);
                showToast('로스터 데이터를 불러오는 중 권한 또는 네트워크 확인이 필요합니다.', 'error');
            });

            appState.unsubWorkouts = onSnapshot(workoutsQuery, (snapshot) => {
                const list = [];
                snapshot.forEach(d => {
                    const data = d.data();
                    list.push({
                        id: d.id,
                        ...data,
                        category: data.type || data.category || '기타',
                        createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : (Number(data.createdAtClient) || 0)
                    });
                });
                appState.workouts = list;
                if (appState.currentPlayer) {
                    renderAllViews();
                }
            }, (err) => {
                console.error('kgb_workouts 동기화 오류:', err);
            });
        }

        function stopRealtimeSync() {
            if (appState.unsubMembers) {
                appState.unsubMembers();
                appState.unsubMembers = null;
            }
            if (appState.unsubWorkouts) {
                appState.unsubWorkouts();
                appState.unsubWorkouts = null;
            }
        }

        // =========================================================================
        // 3. Google 로그인 & 최초 1회 로스터 온보딩
        // =========================================================================
        window.handleGoogleLogin = async function() {
            const btn = document.getElementById('google-signin-btn');
            const errBox = document.getElementById('auth-error-box');
            errBox.classList.add('hidden');
            btn.disabled = true;

            try {
                const provider = new GoogleAuthProvider();
                provider.setCustomParameters({ prompt: 'select_account' });
                await signInWithPopup(auth, provider);
                showToast('Google 계정으로 로그인되었습니다.', 'success');
            } catch (error) {
                console.error('Google 로그인 오류:', error);
                showAuthError(error.code || 'unknown');
            } finally {
                btn.disabled = false;
            }
        };

        window.handleGoogleRedirectLogin = async function() {
            try {
                const provider = new GoogleAuthProvider();
                provider.setCustomParameters({ prompt: 'select_account' });
                await signInWithRedirect(auth, provider);
            } catch (error) {
                showAuthError(error.code || 'unknown');
            }
        };

        window.clearBrowserCache = function() {
            cleanLegacyLocalStorage();
            try { sessionStorage.clear(); } catch (e) {}
            showToast('이전 브라우저 캐시를 초기화했습니다. 다시 시도해 주세요.', 'info');
        };

        window.copyCurrentHostname = function() {
            const host = window.location.hostname || '';
            if (!host) return;
            const tempInput = document.createElement('input');
            tempInput.value = host;
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast(`도메인(${host})이 클립보드에 복사되었습니다.`, 'success');
            } catch (e) {
                showToast('도메인 복사에 실패했습니다. 직접 선택해 복사해 주세요.', 'error');
            }
            document.body.removeChild(tempInput);
        };

        function showAuthError(code) {
            revealLoginControls();
            const errBox = document.getElementById('auth-error-box');
            const titleEl = document.getElementById('auth-error-title');
            const descEl = document.getElementById('auth-error-desc');
            const copyBox = document.getElementById('unauthorized-domain-copy-box');
            const hostCodeEl = document.getElementById('current-hostname-code');

            errBox.classList.remove('hidden');
            if (copyBox) copyBox.classList.add('hidden');

            if (code === 'auth/unauthorized-domain') {
                const host = window.location.hostname || '현재 주소';
                titleEl.textContent = 'Google 로그인 차단됨 (auth/unauthorized-domain)';
                descEl.innerHTML = `현재 접속한 도메인이 Firebase 승인 도메인에 등록되어 있지 않습니다.<br>1) 정식 주소(<strong>https://kgb-66349.web.app</strong>)로 접속하거나,<br>2) Firebase 콘솔 → <strong>Authentication → 설정 → 승인된 도메인</strong>에 아래 주소를 추가해 주세요.`;
                if (copyBox && hostCodeEl) {
                    hostCodeEl.textContent = host;
                    copyBox.classList.remove('hidden');
                }
            } else if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
                titleEl.textContent = '로그인 팝업이 차단되었습니다';
                descEl.textContent = '브라우저에서 팝업 차단을 허용하거나 아래 [리다이렉트 방식으로 재시도] 버튼을 눌러 주세요.';
            } else if (code === 'auth/popup-closed-by-user') {
                titleEl.textContent = '로그인 창이 닫혔습니다';
                descEl.textContent = 'Google 계정 선택을 완료하기 전에 창이 닫혔습니다. 다시 로그인 버튼을 눌러 주세요.';
            } else {
                titleEl.textContent = `Google 로그인 오류 (${code})`;
                descEl.textContent = 'Firebase 콘솔의 Authentication → Sign-in method에서 Google 제공업체 활성화 여부를 확인해 주세요.';
            }
            lucide.createIcons();
        }

        function showOnboardingScreen(user) {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('main-app').classList.add('hidden');
            document.getElementById('onboarding-screen').classList.remove('hidden');

            const avatar = user.photoURL || 'https://placehold.co/100x100/ff6b00/ffffff?text=KGB';
            document.getElementById('onboarding-google-avatar').src = avatar;
            document.getElementById('onboarding-google-name').textContent = `${user.displayName || '팀원'}님 환영합니다!`;
            document.getElementById('onboarding-google-email').textContent = user.email || '';

            const nameInput = document.getElementById('new-player-name');
            if (nameInput && !nameInput.value && user.displayName) {
                nameInput.value = user.displayName;
            }
            lucide.createIcons();
        }

        window.handleCreateNewPlayerProfile = async function(e) {
            e.preventDefault();
            const user = auth.currentUser;
            if (!user) return;

            const name = document.getElementById('new-player-name').value.trim();
            const number = parseInt(document.getElementById('new-player-number').value, 10);
            const position = document.getElementById('new-player-position').value;
            const submitBtn = document.getElementById('onboarding-submit-btn');

            if (!name || isNaN(number)) {
                showToast('이름과 등번호를 정확히 입력해 주세요.', 'error');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = '로스터 등록 중...';

            try {
                const memberDoc = {
                    name,
                    number,
                    position,
                    googleUid: user.uid,
                    email: user.email || '',
                    avatarUrl: user.photoURL || `https://placehold.co/100x100/ff6b00/ffffff?text=%23${number}`,
                    joinedAt: serverTimestamp()
                };
                await withTimeout(setDoc(doc(db, 'kgb_members', user.uid), memberDoc), 8000);
                appState.currentPlayer = { id: user.uid, ...memberDoc };
                showToast(`KGB 로스터 합류 완료! #${number} ${name}`, 'success');
                enterMainApp();
            } catch (err) {
                console.error('로스터 저장 오류:', err);
                showToast('로스터 저장 중 오류가 발생했습니다. Firestore 보안 규칙을 확인해 주세요.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = '로스터 합류 및 시작하기';
            }
        };

        function enterMainApp() {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('onboarding-screen').classList.add('hidden');
            document.getElementById('main-app').classList.remove('hidden');

            const p = appState.currentPlayer;
            document.getElementById('header-user-avatar').src = p.avatarUrl || `https://placehold.co/100x100/ff6b00/ffffff?text=%23${p.number}`;
            document.getElementById('header-user-number').textContent = `#${p.number}`;
            document.getElementById('header-user-name').textContent = p.name;
            document.getElementById('form-author-display').textContent = `#${p.number} ${p.name}`;

            selectWorkoutCategory(document.getElementById('workout-category').value || '농구');
            switchTab(appState.activeTab || 'feed');
            renderAllViews();
        }

        window.handleLogout = async function() {
            try {
                await signOut(auth);
                showToast('로그아웃되었습니다.', 'info');
            } catch (e) {
                console.error('로그아웃 오류:', e);
            }
        };

        // =========================================================================
        // 4. 탭 전환 및 필터 제어
        // =========================================================================
        window.switchTab = function(tabName) {
            appState.activeTab = tabName;
            ['feed', 'records', 'log'].forEach(t => {
                const el = document.getElementById(`tab-${t}`);
                if (el) el.classList.toggle('hidden', t !== tabName);
            });

            document.querySelectorAll('.nav-tab-btn').forEach(btn => {
                const isActive = btn.dataset.tab === tabName;
                btn.className = `nav-tab-btn px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                    isActive ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20' : 'text-gray-400 hover:text-white'
                }`;
            });

            document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
                if (btn.dataset.tab === 'log') return;
                const isActive = btn.dataset.tab === tabName;
                btn.className = `mobile-nav-btn flex flex-col items-center justify-center gap-1 text-xs font-bold transition cursor-pointer ${
                    isActive ? 'text-[#FF6B00]' : 'text-gray-500 hover:text-gray-300'
                }`;
            });

            if (tabName === 'records') {
                renderTeamWorkoutRecords();
            } else if (tabName === 'feed') {
                renderFeed();
            }
            lucide.createIcons();
        };

        window.openTeamWorkoutLog = function() {
            switchTab('log');
            selectWorkoutCategory('팀운동');
        };

        window.setCategoryFilter = function(cat) {
            appState.categoryFilter = cat;
            renderFilterButtons();
            renderFeed();
        };

        window.setMemberFilter = function(memberId) {
            appState.memberFilter = memberId;
            renderFeed();
        };

        function renderFilterButtons() {
            document.querySelectorAll('.cat-filter-btn').forEach(btn => {
                const active = btn.dataset.cat === appState.categoryFilter;
                btn.className = `cat-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    active
                        ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20'
                        : 'bg-[#131D38] border border-slate-800 text-gray-400 hover:text-white hover:border-slate-700'
                }`;
            });

            const select = document.getElementById('member-filter-select');
            if (select) {
                const currentVal = appState.memberFilter;
                select.innerHTML = `<option value="ALL">전체 팀원 (${appState.members.length}명)</option>` +
                    appState.members.map(m => `<option value="${m.id}">#${m.number} ${escapeHtml(m.name)}</option>`).join('');
                select.value = appState.members.some(m => m.id === currentVal) ? currentVal : 'ALL';
            }
        }

        function renderAllViews() {
            renderFilterButtons();
            renderFeed();
            if (appState.activeTab === 'records') {
                renderTeamWorkoutRecords();
            }
            lucide.createIcons();
        }

        // =========================================================================
        // 5. 팀 피드 렌더링, 응원, 댓글, 삭제
        // =========================================================================
        function getCategoryBadge(cat) {
            const map = {
                '팀운동': { emoji: '🏆', cls: 'bg-[#F5C518]/20 text-[#F5C518] border-[#F5C518]/40' },
                '농구': { emoji: '🏀', cls: 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/30' },
                '헬스': { emoji: '🏋️', cls: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
                '러닝': { emoji: '🏃', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
                '기타': { emoji: '⚡', cls: 'bg-blue-500/15 text-blue-400 border-blue-500/30' }
            };
            return map[cat] || map['기타'];
        }

        function renderFeed() {
            const container = document.getElementById('feed-list');
            if (!container) return;

            const filtered = appState.workouts.filter(w => {
                const wCat = w.type || w.category || '기타';
                const catOk = appState.categoryFilter === 'ALL' || wCat === appState.categoryFilter;
                const memOk = appState.memberFilter === 'ALL' || w.memberId === appState.memberFilter;
                return catOk && memOk;
            });

            if (filtered.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full bg-[#131D38] border border-slate-800 rounded-3xl p-10 text-center space-y-3">
                        <div class="w-14 h-14 rounded-2xl bg-[#1C2541] text-[#FF6B00] flex items-center justify-center mx-auto">
                            <i data-lucide="dumbbell" class="w-7 h-7"></i>
                        </div>
                        <p class="text-base font-bold text-gray-200">아직 등록된 운동 인증 기록이 없습니다.</p>
                        <p class="text-xs text-gray-400">첫 번째 운동 인증샷과 기록을 등록해 KGB 팀 피드를 시작해 보세요!</p>
                        <button onclick="switchTab('log')" class="mt-2 px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer">
                            <i data-lucide="plus-circle" class="w-4 h-4"></i>
                            운동 인증하러 가기
                        </button>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            container.innerHTML = filtered.map(w => {
                const author = appState.members.find(m => m.id === w.memberId) || {
                    name: w.memberName || '팀원',
                    number: w.memberNumber ?? 0,
                    position: w.memberPosition || '',
                    avatarUrl: w.memberAvatar || 'https://placehold.co/100x100/1c2541/ffffff?text=KGB'
                };
                const wCat = w.type || w.category || '기타';
                const badge = getCategoryBadge(wCat);
                const cheers = Array.isArray(w.cheers) ? w.cheers : [];
                const comments = Array.isArray(w.comments) ? w.comments : [];
                const hasCheered = appState.currentPlayer && cheers.includes(appState.currentPlayer.id);
                const isMine = appState.currentPlayer && w.memberId === appState.currentPlayer.id;
                const isHighlighted = appState.highlightedWorkoutId === w.id;

                const commentsHtml = comments.map(c => {
                    const cAuthor = appState.members.find(m => m.id === c.memberId) || {
                        name: c.memberName || '팀원',
                        number: c.memberNumber ?? '?'
                    };
                    return `
                        <div class="flex items-start gap-2 text-xs bg-[#0B132B]/90 px-3 py-2 rounded-xl border border-slate-800/80">
                            <span class="font-bold text-[#FF6B00] shrink-0">#${cAuthor.number} ${escapeHtml(cAuthor.name)}</span>
                            <span class="text-gray-300 break-all flex-1">${escapeHtml(c.text)}</span>
                            <span class="text-[10px] text-gray-500 shrink-0">${c.createdAt || ''}</span>
                        </div>
                    `;
                }).join('');

                return `
                    <article id="workout-card-${w.id}" class="bg-[#131D38] border ${isHighlighted ? 'post-highlight-glow' : (wCat === '팀운동' ? 'border-[#F5C518]/30' : 'border-slate-800')} hover:border-slate-700 rounded-3xl overflow-hidden flex flex-col shadow-lg transition">
                        <div class="p-4 flex items-center justify-between gap-2">
                            <div class="flex items-center gap-3">
                                <img src="${author.avatarUrl}" alt="${escapeHtml(author.name)}" class="w-10 h-10 rounded-full object-cover border border-[#FF6B00]/40">
                                <div>
                                    <div class="flex items-center gap-1.5">
                                        <span class="text-xs font-black text-[#FF6B00]">#${author.number}</span>
                                        <span class="text-sm font-extrabold text-white">${escapeHtml(author.name)}</span>
                                        ${author.position ? `<span class="text-[11px] text-gray-500">· ${escapeHtml(author.position)}</span>` : ''}
                                        ${isHighlighted ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FF6B00] text-white">방금 등록됨</span>` : ''}
                                    </div>
                                    <p class="text-[11px] text-gray-400">${w.date} · <span class="text-amber-400 font-bold">${w.duration}분 운동</span></p>
                                </div>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <span class="px-2.5 py-1 rounded-xl border text-xs font-bold ${badge.cls}">
                                    ${badge.emoji} ${wCat}
                                </span>
                                ${isMine ? `
                                    <button onclick="confirmDeleteWorkout('${w.id}')" title="내 기록 삭제" class="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer">
                                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                                    </button>
                                ` : ''}
                            </div>
                        </div>

                        <div class="relative bg-[#0B132B] aspect-[16/10] overflow-hidden cursor-pointer group" onclick="openImageModal('${w.id}')">
                            <img src="${w.imageUrl}" alt="운동 인증샷" class="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300">
                            <div class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-sm text-[11px] text-gray-200 flex items-center gap-1 opacity-90">
                                <i data-lucide="maximize-2" class="w-3 h-3"></i> 확대
                            </div>
                        </div>

                        <div class="p-4 flex-1 flex flex-col justify-between space-y-4">
                            <p class="text-sm text-gray-200 leading-relaxed whitespace-pre-line">${escapeHtml(w.detail)}</p>

                            <div class="space-y-3 pt-2 border-t border-slate-800/80">
                                <div class="flex items-center justify-between">
                                    <button onclick="toggleCheer('${w.id}')" class="px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer ${
                                        hasCheered
                                            ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/25'
                                            : 'bg-[#1C2541] hover:bg-slate-700 text-gray-300'
                                    }">
                                        <span>🔥 화이팅!</span>
                                        <span class="px-1.5 py-0.5 rounded-md bg-black/20 text-[11px]">${cheers.length}</span>
                                    </button>
                                    <span class="text-xs text-gray-500">댓글 ${comments.length}개</span>
                                </div>

                                ${comments.length > 0 ? `<div class="space-y-1.5 max-h-32 overflow-y-auto pr-1">${commentsHtml}</div>` : ''}

                                <form onsubmit="handleAddComment(event, '${w.id}')" class="flex gap-2">
                                    <input type="text" id="comment-input-${w.id}" placeholder="팀원에게 응원 댓글 남기기..." class="flex-1 px-3 py-2 rounded-xl bg-[#0B132B] border border-slate-700 text-xs text-white focus:outline-none focus:border-[#FF6B00]">
                                    <button type="submit" class="px-3 py-2 rounded-xl bg-[#1C2541] hover:bg-[#FF6B00] text-xs font-bold text-gray-200 hover:text-white transition shrink-0 cursor-pointer">등록</button>
                                </form>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');
            lucide.createIcons();
        }

        window.toggleCheer = async function(workoutId) {
            if (!appState.currentPlayer) return;
            const w = appState.workouts.find(item => item.id === workoutId);
            if (!w) return;

            const myId = appState.currentPlayer.id;
            const cheers = Array.isArray(w.cheers) ? w.cheers : [];
            const hasCheered = cheers.includes(myId);

            try {
                await updateDoc(doc(db, 'kgb_workouts', workoutId), {
                    cheers: hasCheered ? arrayRemove(myId) : arrayUnion(myId)
                });
            } catch (err) {
                console.error('응원 업데이트 오류:', err);
            }
        };

        window.handleAddComment = async function(e, workoutId) {
            e.preventDefault();
            if (!appState.currentPlayer) return;
            const input = document.getElementById(`comment-input-${workoutId}`);
            const text = input.value.trim();
            if (!text) return;

            const newComment = {
                id: 'c_' + Date.now(),
                memberId: appState.currentPlayer.id,
                memberName: appState.currentPlayer.name,
                memberNumber: appState.currentPlayer.number,
                text,
                createdAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
            };

            input.value = '';
            try {
                await updateDoc(doc(db, 'kgb_workouts', workoutId), {
                    comments: arrayUnion(newComment)
                });
                showToast('응원 댓글이 등록되었습니다.', 'success');
            } catch (err) {
                console.error('댓글 저장 오류:', err);
                showToast('댓글 등록 중 오류가 발생했습니다.', 'error');
            }
        };

        // =========================================================================
        // 6. 운동 인증 등록 (멈춤 방지 + 완료 확인 팝업 + 팀 피드 자동 이동/포커싱)
        // =========================================================================
        window.selectWorkoutCategory = function(cat) {
            document.getElementById('workout-category').value = cat;
            document.querySelectorAll('.wcat-btn').forEach(btn => {
                const active = btn.dataset.wcat === cat;
                if (active && cat === '팀운동') {
                    btn.className = 'wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer bg-[#F5C518]/20 border-[#F5C518] text-[#F5C518] shadow-inner';
                } else if (active) {
                    btn.className = 'wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer bg-[#FF6B00]/20 border-[#FF6B00] text-[#FF6B00] shadow-inner';
                } else {
                    btn.className = 'wcat-btn py-3 px-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer bg-[#0B132B] border-slate-700 text-gray-400 hover:text-white';
                }
            });

            const notice = document.getElementById('team-workout-notice');
            if (notice) {
                notice.classList.toggle('hidden', cat !== '팀운동');
            }
            lucide.createIcons();
        };

        window.setDurationPreset = function(mins) {
            document.getElementById('workout-duration').value = mins;
        };

        window.handlePhotoUpload = function(e) {
            const file = e.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(evt) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    const maxDim = 800;
                    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                    // Firestore 문서 용량 제한(1MB) 이내로 안전하게 저장되도록 450KB 이하로 압축
                    let quality = 0.72;
                    let dataUrl = canvas.toDataURL('image/jpeg', quality);
                    while (dataUrl.length > 450000 && quality > 0.3) {
                        quality -= 0.1;
                        dataUrl = canvas.toDataURL('image/jpeg', quality);
                    }
                    setPreviewImage(dataUrl);
                };
                img.src = evt.target.result;
            };
            reader.readAsDataURL(file);
        };

        function setPreviewImage(dataUrl) {
            appState.uploadedImageDataUrl = dataUrl;
            document.getElementById('photo-placeholder').classList.add('hidden');
            document.getElementById('photo-preview-wrapper').classList.remove('hidden');
            document.getElementById('photo-preview-img').src = dataUrl;
        }

        function resetWorkoutForm() {
            const form = document.getElementById('workout-form');
            if (form) form.reset();
            const dateInput = document.getElementById('workout-date');
            if (dateInput) dateInput.value = getDateOffset(0);
            document.getElementById('workout-duration').value = 60;
            selectWorkoutCategory('농구');

            appState.uploadedImageDataUrl = '';
            document.getElementById('photo-placeholder').classList.remove('hidden');
            document.getElementById('photo-preview-wrapper').classList.add('hidden');
            document.getElementById('photo-preview-img').src = '';
        }

        function setSubmitButtonLoading(isLoading) {
            appState.isSubmitting = isLoading;
            const submitBtn = document.getElementById('workout-submit-btn');
            if (!submitBtn) return;
            submitBtn.disabled = isLoading;
            if (isLoading) {
                submitBtn.innerHTML = `
                    <span class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>등록 중...</span>
                `;
            } else {
                submitBtn.innerHTML = `
                    <i data-lucide="check-circle" class="w-5 h-5"></i>
                    <span>KGB 팀 피드에 인증 올리기</span>
                `;
                lucide.createIcons();
            }
        }

        // 타임아웃 보호 헬퍼 (네트워크 지연 시 무한 '등록 중...' 방지)
        function withTimeout(promise, ms = 12000) {
            return Promise.race([
                promise,
                new Promise((_, reject) => setTimeout(() => reject(new Error('REQUEST_TIMEOUT')), ms))
            ]);
        }

        window.handleWorkoutSubmit = async function(e) {
            e.preventDefault();
            if (appState.isSubmitting) return;

            if (!appState.currentPlayer || !auth.currentUser) {
                showToast('로그인 세션이 만료되었습니다. 다시 로그인해 주세요.', 'error');
                return;
            }

            const date = document.getElementById('workout-date').value;
            const type = document.getElementById('workout-category').value;
            const duration = parseInt(document.getElementById('workout-duration').value, 10);
            const detail = document.getElementById('workout-detail').value.trim();

            if (!date || isNaN(duration) || !detail) {
                showToast('운동일, 시간, 세부 운동 내용을 모두 입력해 주세요.', 'error');
                return;
            }

            if (!appState.uploadedImageDataUrl) {
                showToast('인증샷 이미지를 첨부해 주세요.', 'error');
                return;
            }

            setSubmitButtonLoading(true);

            const nowClient = Date.now();
            const payload = {
                memberId: appState.currentPlayer.id,
                memberName: appState.currentPlayer.name,
                memberNumber: appState.currentPlayer.number,
                memberPosition: appState.currentPlayer.position,
                memberAvatar: appState.currentPlayer.avatarUrl || '',
                date,
                type,
                category: type,
                duration,
                detail,
                imageUrl: appState.uploadedImageDataUrl,
                cheers: [],
                comments: [],
                createdAt: serverTimestamp(),
                createdAtClient: nowClient
            };

            try {
                const docRef = await withTimeout(addDoc(collection(db, 'kgb_workouts'), payload), 8000);

                // 즉시 로컬 목록 상단에도 반영해 팀 피드 전환 시 딜레이 없이 바로 보이도록 보장
                const createdItem = {
                    id: docRef.id,
                    ...payload,
                    createdAtMs: nowClient
                };
                if (!appState.workouts.some(w => w.id === docRef.id)) {
                    appState.workouts.unshift(createdItem);
                }

                appState.highlightedWorkoutId = docRef.id;
                resetWorkoutForm();
                setSubmitButtonLoading(false);

                // 등록 완료 확인 팝업 표시 후 팀 피드로 이동
                openPostSuccessModal(createdItem);
            } catch (err) {
                console.error('운동 인증 등록 오류:', err);
                setSubmitButtonLoading(false);
                if (err?.message === 'REQUEST_TIMEOUT') {
                    showToast('서버 응답이 지연되고 있습니다. 네트워크 또는 Firestore 보안 규칙을 확인 후 다시 시도해 주세요.', 'error');
                } else {
                    showToast('운동 인증 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.', 'error');
                }
            }
        };

        function openPostSuccessModal(workoutItem) {
            const modal = document.getElementById('post-success-modal');
            const badge = getCategoryBadge(workoutItem.type);
            document.getElementById('success-modal-meta').textContent = `${workoutItem.date} · ${badge.emoji} ${workoutItem.type}`;
            document.getElementById('success-modal-duration').textContent = `${workoutItem.duration}분`;
            document.getElementById('success-modal-detail').textContent = workoutItem.detail;

            modal.classList.remove('hidden');
            lucide.createIcons();

            if (appState.successModalTimer) {
                clearTimeout(appState.successModalTimer);
            }
            appState.successModalTimer = setTimeout(() => {
                confirmAndGoToTeamFeed();
            }, 2000);
        }

        window.confirmAndGoToTeamFeed = function() {
            if (appState.successModalTimer) {
                clearTimeout(appState.successModalTimer);
                appState.successModalTimer = null;
            }
            document.getElementById('post-success-modal').classList.add('hidden');

            // 필터를 '전체'로 초기화하여 방금 올린 게시글이 확실히 보이도록 전환
            appState.categoryFilter = 'ALL';
            appState.memberFilter = 'ALL';
            renderFilterButtons();
            switchTab('feed');

            // 상단 헤더의 팀 피드로 이동 후 방금 올린 게시글 카드로 부드럽게 스크롤 및 하이라이트
            requestAnimationFrame(() => {
                const targetId = appState.highlightedWorkoutId;
                const cardEl = targetId ? document.getElementById(`workout-card-${targetId}`) : null;
                if (cardEl) {
                    cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        };

        // =========================================================================
        // 7. 팀 운동 기록 (출석 매트릭스, 월간 참석률, 최근 1달/3달/6달/1년 MVP)
        // =========================================================================
        function getTeamWorkoutData() {
            const teamLogs = appState.workouts.filter(w => (w.type || w.category) === '팀운동');
            const dateMap = new Map();
            teamLogs.forEach(log => {
                if (!log.date) return;
                if (!dateMap.has(log.date)) {
                    dateMap.set(log.date, {
                        date: log.date,
                        attendeeIds: new Set(),
                        notes: []
                    });
                }
                const entry = dateMap.get(log.date);
                entry.attendeeIds.add(log.memberId);
                if (log.detail) entry.notes.push(log.detail);
            });

            const sessions = Array.from(dateMap.values()).sort((a, b) => b.date.localeCompare(a.date));
            return { teamLogs, sessions };
        }

        function calculatePeriodStats(sessions, days) {
            const cutoffStr = getDateOffset(days);
            const todayStr = getDateOffset(0);
            const periodSessions = sessions.filter(s => s.date >= cutoffStr && s.date <= todayStr);
            const totalSessions = periodSessions.length;

            const ranked = appState.members.map(member => {
                const attended = periodSessions.filter(s => s.attendeeIds.has(member.id)).length;
                const rate = totalSessions > 0 ? Math.round((attended / totalSessions) * 100) : 0;
                return {
                    ...member,
                    attended,
                    totalSessions,
                    rate
                };
            }).sort((a, b) => b.rate - a.rate || b.attended - a.attended || Number(a.number) - Number(b.number));

            return { totalSessions, ranked, cutoffStr, todayStr };
        }

        window.setAttendancePeriod = function(days) {
            appState.selectedPeriodDays = days;
            renderTeamWorkoutRecords();
        };

        window.setSelectedMonth = function(ym) {
            appState.selectedMonth = ym;
            renderTeamWorkoutRecords();
        };

        function renderTeamWorkoutRecords() {
            const { sessions } = getTeamWorkoutData();

            document.getElementById('total-team-sessions-badge').textContent = `${sessions.length}일`;

            const periods = [
                { days: 30, label: '최근 1달 출석왕', badge: '30 DAYS' },
                { days: 90, label: '최근 3달 출석왕', badge: '90 DAYS' },
                { days: 180, label: '최근 6달 출석왕', badge: '180 DAYS' },
                { days: 365, label: '최근 1년 출석왕', badge: '1 YEAR' }
            ];

            const mvpContainer = document.getElementById('period-mvp-cards');
            mvpContainer.innerHTML = periods.map(p => {
                const stat = calculatePeriodStats(sessions, p.days);
                const top = stat.ranked[0];
                const hasData = stat.totalSessions > 0 && top && top.attended > 0;
                const coWinners = hasData
                    ? stat.ranked.filter(m => m.rate === top.rate && m.attended === top.attended)
                    : [];
                const winnerTitle = !hasData
                    ? '기록 없음'
                    : coWinners.length > 1
                    ? `${coWinners.map(w => escapeHtml(w.name)).join(', ')} (공동 1위)`
                    : `#${top.number} ${escapeHtml(top.name)}`;

                const isSelected = appState.selectedPeriodDays === p.days;

                return `
                    <div onclick="setAttendancePeriod(${p.days})" class="cursor-pointer rounded-2xl p-4 border transition ${
                        isSelected
                            ? 'bg-gradient-to-br from-[#1C2541] to-[#FF6B00]/20 border-[#FF6B00] shadow-lg shadow-orange-500/10'
                            : 'bg-[#131D38] border-slate-800 hover:border-slate-700'
                    }">
                        <div class="flex items-center justify-between mb-2.5">
                            <span class="text-xs font-extrabold text-gray-300">${p.label}</span>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30">${p.badge}</span>
                        </div>
                        <div class="flex items-center gap-3">
                            ${hasData
                                ? `<img src="${top.avatarUrl || 'https://placehold.co/100x100/ff6b00/ffffff?text=MVP'}" alt="${escapeHtml(top.name)}" class="w-11 h-11 rounded-full object-cover border-2 border-[#F5C518]">`
                                : `<div class="w-11 h-11 rounded-full bg-[#0B132B] flex items-center justify-center text-gray-600 font-bold">-</div>`}
                            <div class="min-w-0 flex-1">
                                <p class="text-base font-black text-white truncate">${winnerTitle}</p>
                                <p class="text-xs font-bold text-[#FF6B00] mt-0.5">
                                    ${hasData ? `참석률 ${top.rate}% (${top.attended}/${stat.totalSessions}회)` : '팀운동 기록 대기'}
                                </p>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            document.querySelectorAll('.period-tab-btn').forEach(btn => {
                const d = parseInt(btn.dataset.days, 10);
                const active = d === appState.selectedPeriodDays;
                btn.className = `period-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    active ? 'bg-[#FF6B00] text-white shadow' : 'text-gray-400 hover:text-white'
                }`;
            });

            const activePeriodStat = calculatePeriodStats(sessions, appState.selectedPeriodDays);
            document.getElementById('period-range-subtitle').textContent =
                `조회 기간: ${activePeriodStat.cutoffStr} ~ ${activePeriodStat.todayStr} (총 ${activePeriodStat.totalSessions}회 팀운동 기준)`;

            const periodTbody = document.getElementById('period-ranking-tbody');
            if (activePeriodStat.ranked.length === 0) {
                periodTbody.innerHTML = `
                    <tr>
                        <td colspan="5" class="py-8 text-center text-xs text-gray-400">등록된 팀원이 없습니다.</td>
                    </tr>
                `;
            } else {
                periodTbody.innerHTML = activePeriodStat.ranked.map((m, idx) => {
                    const rankIcon = idx === 0 && m.attended > 0
                        ? '<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F5C518] text-gray-950 font-black text-xs">1</span>'
                        : `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0B132B] text-gray-400 font-bold text-xs">${idx + 1}</span>`;

                    return `
                        <tr class="hover:bg-[#0B132B]/50 transition">
                            <td class="py-3 px-3.5">${rankIcon}</td>
                            <td class="py-3 px-3.5">
                                <div class="flex items-center gap-2">
                                    <img src="${m.avatarUrl || 'https://placehold.co/100x100/1c2541/ffffff?text=KGB'}" alt="${escapeHtml(m.name)}" class="w-7 h-7 rounded-full object-cover border border-slate-700">
                                    <span class="text-xs font-black text-[#FF6B00]">#${m.number}</span>
                                    <span class="font-bold text-white">${escapeHtml(m.name)}</span>
                                </div>
                            </td>
                            <td class="py-3 px-3.5 text-right text-xs font-bold text-gray-300">${m.attended} / ${m.totalSessions}회</td>
                            <td class="py-3 px-3.5 text-right font-black text-[#F5C518]">${m.rate}%</td>
                            <td class="py-3 px-3.5">
                                <div class="w-full h-2.5 bg-[#0B132B] rounded-full overflow-hidden border border-slate-800">
                                    <div class="h-full bg-gradient-to-r from-[#FF6B00] to-[#F5C518] rounded-full transition-all duration-500" style="width: ${m.rate}%"></div>
                                </div>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

            renderPeriodAttendanceChart(activePeriodStat.ranked);

            // 월간 참석률 현황
            const currentYm = getDateOffset(0).slice(0, 7);
            const monthSet = new Set([currentYm]);
            sessions.forEach(s => monthSet.add(s.date.slice(0, 7)));
            const availableMonths = Array.from(monthSet).sort((a, b) => b.localeCompare(a));

            if (!appState.selectedMonth || !availableMonths.includes(appState.selectedMonth)) {
                appState.selectedMonth = availableMonths[0];
            }

            const monthSelect = document.getElementById('month-filter-select');
            monthSelect.innerHTML = availableMonths.map(ym => {
                const [y, m] = ym.split('-');
                return `<option value="${ym}">${y}년 ${parseInt(m, 10)}월</option>`;
            }).join('');
            monthSelect.value = appState.selectedMonth;

            const monthSessions = sessions.filter(s => s.date.startsWith(appState.selectedMonth));
            const monthTotal = monthSessions.length;
            const [selY, selM] = appState.selectedMonth.split('-');
            document.getElementById('monthly-summary-subtitle').textContent =
                `${selY}년 ${parseInt(selM, 10)}월 팀운동 총 ${monthTotal}회 진행 기준 월간 참석률`;

            const monthlyStats = appState.members.map(m => {
                const attended = monthSessions.filter(s => s.attendeeIds.has(m.id)).length;
                const rate = monthTotal > 0 ? Math.round((attended / monthTotal) * 100) : 0;
                return { ...m, attended, monthTotal, rate };
            }).sort((a, b) => b.rate - a.rate || b.attended - a.attended || Number(a.number) - Number(b.number));

            const monthlyCards = document.getElementById('monthly-member-cards');
            if (monthlyStats.length === 0) {
                monthlyCards.innerHTML = `
                    <div class="p-4 rounded-xl bg-[#0B132B] border border-slate-800 text-center text-xs text-gray-400">
                        집계할 팀원 데이터가 없습니다.
                    </div>
                `;
            } else {
                monthlyCards.innerHTML = monthlyStats.map(m => `
                    <div class="p-3 rounded-xl bg-[#0B132B] border border-slate-800 flex items-center justify-between gap-3">
                        <div class="flex items-center gap-2.5">
                            <img src="${m.avatarUrl || 'https://placehold.co/100x100/1c2541/ffffff?text=KGB'}" alt="${escapeHtml(m.name)}" class="w-8 h-8 rounded-full object-cover border border-slate-700">
                            <div>
                                <p class="text-xs font-extrabold text-white"><span class="text-[#FF6B00] mr-1">#${m.number}</span>${escapeHtml(m.name)}</p>
                                <p class="text-[11px] text-gray-400">출석 ${m.attended}회 / ${m.monthTotal}회</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <span class="text-base font-black ${m.rate >= 75 ? 'text-emerald-400' : m.rate >= 50 ? 'text-[#F5C518]' : 'text-gray-400'}">${m.rate}%</span>
                        </div>
                    </div>
                `).join('');
            }

            renderMonthlyAttendanceChart(monthlyStats);
            renderAttendanceMatrix(sessions);
            lucide.createIcons();
        }

        function renderPeriodAttendanceChart(rankedMembers) {
            const ctx = document.getElementById('periodAttendanceChart')?.getContext('2d');
            if (!ctx) return;
            if (appState.charts.periodBar) appState.charts.periodBar.destroy();

            appState.charts.periodBar = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: rankedMembers.map(m => `#${m.number} ${m.name}`),
                    datasets: [{
                        label: '참석률 (%)',
                        data: rankedMembers.map(m => m.rate),
                        backgroundColor: ['#F5C518', '#FF6B00', '#3B82F6', '#10B981', '#A855F7'],
                        borderRadius: 10,
                        maxBarThickness: 44
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: (c) => `참석률: ${c.raw}%`
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#F3F4F6', font: { weight: 'bold', size: 12 } },
                            grid: { display: false }
                        },
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { color: '#9CA3AF', callback: (v) => `${v}%` },
                            grid: { color: 'rgba(51, 65, 85, 0.45)' }
                        }
                    }
                }
            });
        }

        function renderMonthlyAttendanceChart(monthlyStats) {
            const ctx = document.getElementById('monthlyAttendanceChart')?.getContext('2d');
            if (!ctx) return;
            if (appState.charts.monthlyHorizontal) appState.charts.monthlyHorizontal.destroy();

            appState.charts.monthlyHorizontal = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: monthlyStats.map(m => `#${m.number} ${m.name}`),
                    datasets: [{
                        label: '월간 참석률 (%)',
                        data: monthlyStats.map(m => m.rate),
                        backgroundColor: ['#FF6B00', '#F5C518', '#10B981', '#3B82F6', '#A855F7'],
                        borderRadius: 8,
                        barThickness: 24
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: (c) => `월간 참석률: ${c.raw}%`
                            }
                        }
                    },
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { color: '#9CA3AF', callback: (v) => `${v}%` },
                            grid: { color: 'rgba(51, 65, 85, 0.45)' }
                        },
                        y: {
                            ticks: { color: '#F3F4F6', font: { weight: 'bold', size: 12 } },
                            grid: { display: false }
                        }
                    }
                }
            });
        }

        function renderAttendanceMatrix(sessions) {
            const thead = document.getElementById('attendance-matrix-thead');
            const tbody = document.getElementById('attendance-matrix-tbody');
            const countBadge = document.getElementById('attendance-matrix-count');

            countBadge.textContent = `총 ${sessions.length}회 팀운동`;

            thead.innerHTML = `
                <tr class="bg-[#0B132B]/90 text-gray-300 text-xs border-b border-slate-800">
                    <th class="py-3.5 px-4 font-extrabold whitespace-nowrap">팀운동 날짜</th>
                    ${appState.members.map(m => `
                        <th class="py-3.5 px-4 font-extrabold text-center whitespace-nowrap">
                            <span class="text-[#FF6B00] mr-1">#${m.number}</span>${escapeHtml(m.name)}
                        </th>
                    `).join('')}
                    <th class="py-3.5 px-4 font-extrabold text-right whitespace-nowrap">출석 인원</th>
                </tr>
            `;

            if (sessions.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="${appState.members.length + 2}" class="py-10 text-center text-sm text-gray-400">
                            아직 '팀운동'으로 등록된 출석 기록이 없습니다. [운동 인증하기]에서 '팀운동'을 선택해 첫 기록을 남겨보세요!
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = sessions.map(s => {
                const presentCount = appState.members.filter(m => s.attendeeIds.has(m.id)).length;
                const cells = appState.members.map(m => {
                    const isPresent = s.attendeeIds.has(m.id);
                    return `
                        <td class="py-3.5 px-4 text-center">
                            ${isPresent
                                ? '<span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-black text-xs">O</span>'
                                : '<span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0B132B] text-gray-600 font-bold text-xs">-</span>'
                            }
                        </td>
                    `;
                }).join('');

                return `
                    <tr class="hover:bg-[#0B132B]/50 transition">
                        <td class="py-3.5 px-4 whitespace-nowrap">
                            <span class="font-bold text-white">${s.date}</span>
                            <span class="block text-[11px] text-gray-500 truncate max-w-[200px]">${escapeHtml(s.notes[0] || '팀운동')}</span>
                        </td>
                        ${cells}
                        <td class="py-3.5 px-4 text-right whitespace-nowrap">
                            <span class="px-2.5 py-1 rounded-lg bg-[#1C2541] text-xs font-extrabold text-[#F5C518]">${presentCount} / ${appState.members.length}명</span>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        // =========================================================================
        // 8. 모달, 삭제, 유틸리티
        // =========================================================================
        let confirmCallback = null;

        function openConfirmModal(title, message, onConfirm) {
            document.getElementById('confirm-title').textContent = title;
            document.getElementById('confirm-message').textContent = message;
            confirmCallback = onConfirm;
            document.getElementById('confirm-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        window.closeConfirmModal = function(confirmed) {
            document.getElementById('confirm-modal').classList.add('hidden');
            if (confirmed && typeof confirmCallback === 'function') {
                confirmCallback();
            }
            confirmCallback = null;
        };

        window.confirmDeleteWorkout = function(workoutId) {
            openConfirmModal('운동 기록 삭제', '이 운동 인증 게시물을 삭제하시겠습니까? 팀운동 기록인 경우 출석부에서도 제외됩니다.', async () => {
                try {
                    await deleteDoc(doc(db, 'kgb_workouts', workoutId));
                    appState.workouts = appState.workouts.filter(w => w.id !== workoutId);
                    renderAllViews();
                    showToast('운동 기록이 삭제되었습니다.', 'info');
                } catch (err) {
                    console.error('삭제 오류:', err);
                    showToast('삭제 중 오류가 발생했습니다.', 'error');
                }
            });
        };

        window.openImageModal = function(workoutId) {
            const w = appState.workouts.find(item => item.id === workoutId);
            if (!w) return;
            const author = appState.members.find(m => m.id === w.memberId) || {
                name: w.memberName || '팀원',
                number: w.memberNumber ?? 0
            };
            const wCat = w.type || w.category || '기타';
            document.getElementById('modal-image').src = w.imageUrl;
            document.getElementById('modal-caption').textContent = `#${author.number} ${author.name} (${w.date} · ${wCat}) - ${w.detail}`;
            document.getElementById('image-modal').classList.remove('hidden');
            lucide.createIcons();
        };

        window.closeImageModal = function() {
            document.getElementById('image-modal').classList.add('hidden');
        };

        function showToast(message, type = 'info') {
            const container = document.getElementById('toast-container');
            const colors = {
                success: 'bg-emerald-600 border-emerald-400 text-white',
                info: 'bg-[#1C2541] border-[#FF6B00]/60 text-white',
                error: 'bg-red-600 border-red-400 text-white'
            };
            const el = document.createElement('div');
            el.className = `px-4 py-3 rounded-2xl border shadow-xl text-xs sm:text-sm font-bold animate-fade-in ${colors[type] || colors.info}`;
            el.textContent = message;
            container.appendChild(el);
            setTimeout(() => {
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.3s';
                setTimeout(() => el.remove(), 300);
            }, 3000);
        }

        function escapeHtml(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
            initApp();
        });
    </script>
</body>
</html>

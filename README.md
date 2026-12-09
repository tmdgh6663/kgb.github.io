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
            <div id="google-login-controls" class="hidden space-y-4">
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
                            <p id="period-range-subtitle" class="text

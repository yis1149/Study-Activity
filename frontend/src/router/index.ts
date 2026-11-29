import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../utils/auth'

// 페이지 컴포넌트 임포트
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'

// 학습 기록 페이지
import KoreanBooks from '../pages/KoreanBooks.vue'
import KoreanBooksMy from '../pages/KoreanBooksMy.vue'
import EnglishBooks from '../pages/EnglishBooks.vue'
import EnglishBooksMy from '../pages/EnglishBooksMy.vue'
import FocusListening from '../pages/FocusListening.vue'
import FocusListeningMy from '../pages/FocusListeningMy.vue'
import CasualListening from '../pages/CasualListening.vue'
import CasualListeningMy from '../pages/CasualListeningMy.vue'
import StudyActivity from '../pages/StudyActivity.vue'
import StudyActivityMy from '../pages/StudyActivityMy.vue'

// 관리 메뉴 페이지
import UserInfo from '../pages/UserInfo.vue'
import ChildInfo from '../pages/ChildInfo.vue'

// 예시 페이지 (ReadingLog)
import ReadingLog from '../pages/ReadingLog.vue'

const routes = [
  // 로그인 페이지
  { path: '/login', name: 'Login', component: Login },

  // 홈 대시보드
  { path: '/', name: 'Home', component: Home },

  // 학습 기록
  { path: '/korean-books', name: 'KoreanBooks', component: KoreanBooks },
  { path: '/korean-books/my', name: 'KoreanBooksMy', component: KoreanBooksMy },
  { path: '/english-books', name: 'EnglishBooks', component: EnglishBooks },
  { path: '/english-books/my', name: 'EnglishBooksMy', component: EnglishBooksMy },
  { path: '/focus-listening', name: 'FocusListening', component: FocusListening },
  { path: '/focus-listening/my', name: 'FocusListeningMy', component: FocusListeningMy },
  { path: '/casual-listening', name: 'CasualListening', component: CasualListening },
  { path: '/casual-listening/my', name: 'CasualListeningMy', component: CasualListeningMy },
  { path: '/study-activity', name: 'StudyActivity', component: StudyActivity },
  { path: '/study-activity/my', name: 'StudyActivityMy', component: StudyActivityMy },

  // 관리 메뉴
  { path: '/user-info', name: 'UserInfo', component: UserInfo },
  { path: '/child-info', name: 'ChildInfo', component: ChildInfo },

  // 예시 페이지
  { path: '/reading-log', name: 'ReadingLog', component: ReadingLog },

  // 잘못된 경로는 홈으로 리다이렉트
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

// 네비게이션 가드: 미인증 사용자는 로그인 페이지로 이동
router.beforeEach((to, _from, next) => {
  const loggedIn = isAuthenticated()

  if (to.path !== '/login' && !loggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (to.path === '/login' && loggedIn) {
    next({ path: '/' })
  } else {
    next()
  }
})

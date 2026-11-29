<template>
  <v-app class="app-layout">
    <!-- 1. 로그인 페이지: 사이드바/상단바 없는 단독 풀화면 레이아웃 -->
    <template v-if="isLoginPage">
      <router-view />
    </template>

    <!-- 2. 메인 대시보드 레이아웃 (로그인 상태) -->
    <template v-else>
      <!-- 좌측 사이드바 -->
      <v-navigation-drawer
        v-model="drawer"
        :width="260"
        color="grey-darken-4"
        class="sidebar"
      >
        <!-- 사이드바 헤더 -->
        <div class="sidebar-header d-flex align-center justify-space-between">
          <div class="d-flex align-center text-truncate" @click="goHome" style="cursor: pointer;">
            <v-icon color="indigo-lighten-2" class="mr-2 flex-shrink-0">mdi-book-open-page-variant</v-icon>
            <span class="sidebar-title text-truncate">Study Activity</span>
          </div>
          <!-- <button
            class="sidebar-inner-toggle"
            title="좌측 메뉴 최소화 (<<)"
            @click.stop="toggleSidebar"
          >
            &lt;&lt;
          </button> -->
        </div>

        <v-divider color="grey-darken-2" />

        <!-- 메뉴 트리 -->
        <v-list density="compact" nav class="sidebar-menu">
          <!-- 학습 기록 섹션 -->
          <v-list-subheader class="sidebar-subheader">학습 기록</v-list-subheader>

          <!-- 한글책 -->
          <v-list-group v-model="open.korean">
            <template v-slot:activator="{ props }">
              <v-list-item
                v-bind="props"
                prepend-icon="mdi-book-open-variant"
                title="한글책"
                class="menu-group-item"
              />
            </template>
            <v-list-item
              prepend-icon="mdi-format-list-bulleted"
              title="읽은책 목록"
              :active="isActiveTab('/korean-books')"
              class="menu-sub-item"
              @click="openTab('한글책 - 읽은책 목록', '/korean-books', '한글책')"
            />
            <v-list-item
              prepend-icon="mdi-account-outline"
              title="My 기록"
              :active="isActiveTab('/korean-books/my')"
              class="menu-sub-item"
              @click="openTab('한글책 - My 기록', '/korean-books/my', '한글책')"
            />
          </v-list-group>

          <!-- 영어책 -->
          <v-list-group v-model="open.english">
            <template v-slot:activator="{ props }">
              <v-list-item
                v-bind="props"
                prepend-icon="mdi-book-alphabet"
                title="영어책"
                class="menu-group-item"
              />
            </template>
            <v-list-item
              prepend-icon="mdi-format-list-bulleted"
              title="읽은책 목록"
              :active="isActiveTab('/english-books')"
              class="menu-sub-item"
              @click="openTab('영어책 - 읽은책 목록', '/english-books', '영어책')"
            />
            <v-list-item
              prepend-icon="mdi-account-outline"
              title="My 기록"
              :active="isActiveTab('/english-books/my')"
              class="menu-sub-item"
              @click="openTab('영어책 - My 기록', '/english-books/my', '영어책')"
            />
          </v-list-group>

          <!-- 집중듣기 -->
          <v-list-group v-model="open.focus">
            <template v-slot:activator="{ props }">
              <v-list-item
                v-bind="props"
                prepend-icon="mdi-headphones"
                title="집중듣기"
                class="menu-group-item"
              />
            </template>
            <v-list-item
              prepend-icon="mdi-format-list-bulleted"
              title="집중듣기 목록"
              :active="isActiveTab('/focus-listening')"
              class="menu-sub-item"
              @click="openTab('집중듣기 목록', '/focus-listening', '집중듣기')"
            />
            <v-list-item
              prepend-icon="mdi-account-outline"
              title="My 기록"
              :active="isActiveTab('/focus-listening/my')"
              class="menu-sub-item"
              @click="openTab('집중듣기 - My 기록', '/focus-listening/my', '집중듣기')"
            />
          </v-list-group>

          <!-- 흘려듣기 -->
          <v-list-group v-model="open.casual">
            <template v-slot:activator="{ props }">
              <v-list-item
                v-bind="props"
                prepend-icon="mdi-music-note"
                title="흘려듣기"
                class="menu-group-item"
              />
            </template>
            <v-list-item
              prepend-icon="mdi-format-list-bulleted"
              title="흘려듣기 목록"
              :active="isActiveTab('/casual-listening')"
              class="menu-sub-item"
              @click="openTab('흘려듣기 목록', '/casual-listening', '흘려듣기')"
            />
            <v-list-item
              prepend-icon="mdi-account-outline"
              title="My 기록"
              :active="isActiveTab('/casual-listening/my')"
              class="menu-sub-item"
              @click="openTab('흘려듣기 - My 기록', '/casual-listening/my', '흘려듣기')"
            />
          </v-list-group>

          <!-- 학습활동 -->
          <v-list-group v-model="open.activity">
            <template v-slot:activator="{ props }">
              <v-list-item
                v-bind="props"
                prepend-icon="mdi-school"
                title="학습활동"
                class="menu-group-item"
              />
            </template>
            <v-list-item
              prepend-icon="mdi-format-list-bulleted"
              title="학습활동 목록"
              :active="isActiveTab('/study-activity')"
              class="menu-sub-item"
              @click="openTab('학습활동 목록', '/study-activity', '학습활동')"
            />
            <v-list-item
              prepend-icon="mdi-account-outline"
              title="My 기록"
              :active="isActiveTab('/study-activity/my')"
              class="menu-sub-item"
              @click="openTab('학습활동 - My 기록', '/study-activity/my', '학습활동')"
            />
          </v-list-group>

          <v-divider class="my-2" color="grey-darken-2" />

          <!-- 관리 메뉴 섹션 -->
          <v-list-subheader class="sidebar-subheader">관리 메뉴</v-list-subheader>

          <v-list-item
            prepend-icon="mdi-account-cog"
            title="사용자 정보 관리"
            :active="isActiveTab('/user-info')"
            class="menu-group-item"
            @click="openTab('사용자 정보 관리', '/user-info', '관리 메뉴')"
          />
          <v-list-item
            prepend-icon="mdi-account-child"
            title="자녀 정보 관리"
            :active="isActiveTab('/child-info')"
            class="menu-group-item"
            @click="openTab('자녀 정보 관리', '/child-info', '관리 메뉴')"
          />
        </v-list>

        <!-- 사이드바 하단 사용자 프로필 & 로그아웃 -->
        <template v-slot:append>
          <div class="user-footer pa-3">
            <v-divider class="mb-3" color="grey-darken-2" />
            <div class="user-card d-flex align-center justify-space-between pa-2 rounded-lg">
              <div class="user-profile-info d-flex align-center text-truncate mr-2" style="min-width: 0;">
                <v-avatar size="32" color="indigo-darken-2" class="mr-2 flex-shrink-0">
                  <!-- <v-icon size="18" color="white">mdi-account</v-icon> -->
                   {{ currentUser?.USER_ID.substring(0,1) }}
                </v-avatar>
                <div class="text-truncate" style="min-width: 0;">
                  <div class="user-name text-body-2 font-weight-bold text-white text-truncate" :title="currentUser?.USER_NAME || currentUser?.USER_ID || '사용자'">
                    {{ currentUser?.USER_NAME || currentUser?.USER_ID || '사용자' }}
                  </div>
                  <div class="user-role text-caption text-grey-lighten-1">
                    {{ currentUser?.IS_CHILD === 'Y' ? '자녀 회원' : '학부모 회원' }}
                  </div>
                </div>
              </div> 
              <v-btn
                size="x-small"
                variant="tonal"
                color="red-lighten-2"
                class="logout-btn flex-shrink-0 text-caption font-weight-bold px-2"
                title="로그아웃"
                @click="handleLogout"
              >
                <v-icon size="14" class="mr-1">mdi-logout</v-icon>
                로그아웃
              </v-btn>
            </div>
          </div>
        </template>
      </v-navigation-drawer>

      <!-- 메인 영역 -->
      <v-main class="main-area">
        <!-- 상단 헤더 바 (좌측 메뉴 최소화/복귀 토글) -->
        <div class="top-header-bar">
          <button
            class="sidebar-toggle-btn"
            :title="isMinimized ? '좌측 메뉴 펼치기 (>>)' : '좌측 메뉴 최소화 (<<)'"
            @click="toggleSidebar"
          >
            {{ isMinimized ? '>>' : '<<' }}
          </button>
          <div class="top-header-content"></div>
        </div>

        <!-- 상단 탭바 -->
        <div class="tab-bar">
          <div class="tab-scroll-wrap">
            <!-- 홈 탭 -->
            <div
              class="tab-item tab-home-btn"
              :class="{ active: activeTabPath === '/' }"
              title="홈 화면"
              @click="goHome"
            >Home
              <!-- <v-icon size="16">mdi-home</v-icon> -->
            </div>

            <!-- 열려 있는 각 탭들 -->
            <div
              v-for="tab in tabs"
              :key="tab.path"
              class="tab-item"
              :class="{ active: activeTabPath === tab.path }"
              @click="switchTab(tab)"
            >
              <span class="tab-title">{{ tab.title }}</span>
              <button class="tab-close" @click.stop="closeTab(tab)">×</button>
            </div>
          </div>
        </div>

        <!-- 콘텐츠 영역 -->
        <div class="content-area">
          <!-- 1. 활성 탭이 홈인 경우 -->
          <template v-if="activeTabPath === '/'">
            <div class="content-body pa-6">
              <router-view :key="'home'" />
            </div>
          </template>

          <!-- 2. 활성 탭이 서브페이지인 경우 -->
          <template v-else>
            <div class="content-header">
              <div class="content-header__title">{{ activeTab?.title || '페이지' }}</div>
              <ul class="breadcrumbs">
                <li><span class="breadcrumb-home" @click="goHome" style="cursor: pointer;">🏠</span></li>
                <li v-if="activeTab?.section">{{ activeTab.section }}</li>
                <li>{{ activeTab?.title }}</li>
              </ul>
            </div>

            <!-- 라우터 뷰 (각 탭 콘텐츠) -->
            <div class="content-body">
              <router-view :key="activeTabPath" />
            </div>
          </template>
        </div>
      </v-main>
    </template>
  </v-app>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAuthUser, clearAuthUser, UserProfile } from './utils/auth'

const router = useRouter()
const route = useRoute()

// 좌측 메뉴 최소화 상태 및 토글 함수
const isMinimized = ref(false)
const drawer = ref(true)

const toggleSidebar = () => {
  isMinimized.value = !isMinimized.value
  drawer.value = !isMinimized.value
}
const currentUser = ref<UserProfile | null>(null)

// 로그인 페이지 여부 확인
const isLoginPage = computed(() => route.path === '/login')

// 사용자 정보 갱신
const updateCurrentUser = () => {
  currentUser.value = getAuthUser()
}

onMounted(() => {
  updateCurrentUser()
})

// 메뉴 경로와 제목/섹션 매핑 정의
const ROUTE_MENU_MAP: Record<string, { title: string; section: string }> = {
  '/korean-books': { title: '한글책 - 읽은책 목록', section: '한글책' },
  '/korean-books/my': { title: '한글책 - My 기록', section: '한글책' },
  '/english-books': { title: '영어책 - 읽은책 목록', section: '영어책' },
  '/english-books/my': { title: '영어책 - My 기록', section: '영어책' },
  '/focus-listening': { title: '집중듣기 목록', section: '집중듣기' },
  '/focus-listening/my': { title: '집중듣기 - My 기록', section: '집중듣기' },
  '/casual-listening': { title: '흘려듣기 목록', section: '흘려듣기' },
  '/casual-listening/my': { title: '흘려듣기 - My 기록', section: '흘려듣기' },
  '/study-activity': { title: '학습활동 목록', section: '학습활동' },
  '/study-activity/my': { title: '학습활동 - My 기록', section: '학습활동' },
  '/user-info': { title: '사용자 정보 관리', section: '관리 메뉴' },
  '/child-info': { title: '자녀 정보 관리', section: '관리 메뉴' },
  '/reading-log': { title: '독서 일기', section: '학습 기록' },
}

// 탭 타입
interface Tab {
  title: string
  path: string
  section: string
}

const tabs = ref<Tab[]>([])
const activeTabPath = ref<string>('/')

const activeTab = computed(() => tabs.value.find(t => t.path === activeTabPath.value))

// 현재 탭이 활성 상태인지 확인
const isActiveTab = (path: string) => activeTabPath.value === path

// 라우트 변경 감지: 홈 화면의 바로가기 카드나 링크로 이동 시에도 상단 탭을 자동으로 생성하고 활성화
watch(
  () => route.path,
  (newPath) => {
    updateCurrentUser()
    if (newPath === '/login') return

    activeTabPath.value = newPath

    if (newPath === '/') {
      return
    }

    // 경로에 매핑된 메뉴가 있고 탭 목록에 없으면 탭 자동 추가
    const menuInfo = ROUTE_MENU_MAP[newPath]
    if (menuInfo) {
      const existing = tabs.value.find(t => t.path === newPath)
      if (!existing) {
        tabs.value.push({
          title: menuInfo.title,
          path: newPath,
          section: menuInfo.section
        })
      }
    }
  },
  { immediate: true }
)

// 메뉴 열림 상태
const open = reactive({
  korean: false,
  english: false,
  focus: false,
  casual: false,
  activity: false,
})

// 홈으로 이동
const goHome = () => {
  activeTabPath.value = '/'
  router.push('/')
}

// 탭 열기 (사이드바에서 클릭 시)
const openTab = (title: string, path: string, section: string) => {
  const existing = tabs.value.find(t => t.path === path)
  if (!existing) {
    tabs.value.push({ title, path, section })
  }
  activeTabPath.value = path
  router.push(path)
}

// 탭 전환
const switchTab = (tab: Tab) => {
  activeTabPath.value = tab.path
  router.push(tab.path)
}

// 탭 닫기
const closeTab = (tab: Tab) => {
  const idx = tabs.value.findIndex(t => t.path === tab.path)
  if (idx !== -1) {
    tabs.value.splice(idx, 1)
  }
  if (activeTabPath.value === tab.path) {
    if (tabs.value.length > 0) {
      const next = tabs.value[Math.max(0, idx - 1)]
      activeTabPath.value = next.path
      router.push(next.path)
    } else {
      activeTabPath.value = '/'
      router.push('/')
    }
  }
}

// 로그아웃 처리
const handleLogout = () => {
  clearAuthUser()
  currentUser.value = null
  tabs.value = []
  activeTabPath.value = '/'
  router.push('/login')
}
</script>

<style scoped>
/* ── 전체 레이아웃 ── */
.app-layout {
  font-family: 'Pretendard', 'Noto Sans KR', sans-serif;
}

/* ── 사이드바 ── */
.sidebar-header {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background: #1a1a2e;
}
.sidebar-title {
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.sidebar-subheader {
  color: #9e9e9e !important;
  font-size: 11px !important;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 12px 16px 4px !important;
}
:deep(.menu-group-item .v-list-item-title) {
  font-size: 13px;
  color: #e0e0e0;
}
:deep(.menu-sub-item) {
  padding-left: 32px !important;
}
:deep(.menu-sub-item .v-list-item-title) {
  font-size: 12px;
  color: #bdbdbd;
}
:deep(.v-list-item--active) {
  background-color: rgba(66, 133, 244, 0.2) !important;
}
:deep(.v-list-item--active .v-list-item-title) {
  color: #4285f4 !important;
  font-weight: 600;
}

/* 사이드바 하단 프로필 */
.user-footer {
  background: #161626;
}
.user-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.logout-btn {
  letter-spacing: 0;
  transition: all 0.2s ease;
}
.logout-btn:hover {
  background-color: rgba(239, 83, 80, 0.25) !important;
}

/* ── 메인 영역 ── */
.main-area {
  background: #f5f6fa;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

/* ── 상단 헤더 바 (메뉴 최소화 토글 영역) ── */
.top-header-bar {
  height: 32px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.sidebar-toggle-btn {
  height: 100%;
  width: 32px;
  background: #1a1a2e;
  color: #cfd8dc;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -1px;
  transition: all 0.2s ease;
  user-select: none;
}

.sidebar-toggle-btn:hover {
  background: #272740;
  color: #ffffff;
}

.sidebar-inner-toggle {
  background: transparent;
  color: #9e9e9e;
  border: none;
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -1px;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all 0.2s;
}

.sidebar-inner-toggle:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.tab-home-btn {
  padding: 6px 10px;
  background: #37474f;
  color: #ffffff;
  border-color: #37474f;
}

.tab-home-btn.active {
  background: #263238;
  color: #ffffff;
  border-color: #263238;
}

/* ── 탭바 ── */
.tab-bar {
  background: #ffffff;
  border-bottom: 1px solid #e0e0e0;
  padding: 0 8px;
  flex-shrink: 0;
  overflow-x: auto;
}
.tab-scroll-wrap {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  padding-top: 6px;
  min-width: max-content;
}
.tab-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid #e0e0e0;
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: #f0f0f0;
  cursor: pointer;
  font-size: 12px;
  color: #757575;
  transition: background 0.15s;
  white-space: nowrap;
}
.tab-item:hover {
  background: #e3e9ff;
}
.tab-item.active {
  background: #fff;
  color: #1a237e;
  font-weight: 600;
  border-bottom-color: #fff;
}
.tab-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #9e9e9e;
  line-height: 1;
  padding: 0 2px;
  border-radius: 50%;
}
.tab-close:hover {
  color: #e53935;
  background: #fce4ec;
}

/* ── 콘텐츠 영역 ── */
.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 콘텐츠 헤더 */
.content-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 12px 24px;
  border-bottom: 1px solid #e0e0e0;
  flex-shrink: 0;
}
.content-header__title {
  font-size: 16px;
  font-weight: 700;
  color: #1a237e;
}
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 12px;
  color: #9e9e9e;
}
.breadcrumbs li + li::before {
  content: '›';
  margin-right: 8px;
  color: #bdbdbd;
}
.breadcrumb-home {
  font-size: 14px;
}

/* 콘텐츠 본문 */
.content-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}
</style>

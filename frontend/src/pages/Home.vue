<template>
  <div class="home-container">
    <!-- 상단 웰컴 배너 -->
    <v-card class="welcome-card elevation-2 pa-6 mb-6" rounded="lg">
      <div class="d-flex align-center justify-space-between flex-wrap">
        <div>
          <div class="d-flex align-center mb-1">
            <h2 class="text-h5 font-weight-bold text-indigo-darken-4 mr-2">
              안녕하세요, {{ currentUser?.USER_NAME || '학습자' }}님! 👋
            </h2>
            <v-chip
              size="small"
              :color="currentUser?.IS_CHILD === 'Y' ? 'teal' : 'indigo'"
              variant="flat"
              class="font-weight-bold"
            >
              {{ currentUser?.IS_CHILD === 'Y' ? '자녀 계정' : '학부모 계정' }}
            </v-chip>
          </div>
          <p class="text-body-2 text-grey-darken-1 mb-0">
            오늘도 즐거운 독서와 학습 활동을 기록해 보세요.
          </p>
        </div>
        <div class="d-none d-md-flex align-center">
          <v-icon size="48" color="indigo-lighten-2">mdi-book-education-outline</v-icon>
        </div>
      </div>
    </v-card>

    <!-- 빠른 바로가기 카드 섹션 -->
    <h3 class="text-subtitle-1 font-weight-bold text-grey-darken-3 mb-3">
      📌 학습 활동 바로가기
    </h3>
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="4" v-for="menu in quickMenus" :key="menu.title">
        <v-card
          class="quick-card pa-4 cursor-pointer"
          elevation="1"
          rounded="lg"
          hover
          @click="goMenu(menu.path)"
        >
          <div class="d-flex align-center">
            <v-avatar :color="menu.color" size="48" class="mr-3">
              <v-icon color="white">{{ menu.icon }}</v-icon>
            </v-avatar>
            <div>
              <div class="text-subtitle-2 font-weight-bold">{{ menu.title }}</div>
              <div class="text-caption text-grey-darken-1">{{ menu.desc }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 안내 박스 -->
    <v-card class="info-card pa-5" variant="tonal" color="indigo" rounded="lg">
      <div class="d-flex">
        <v-icon color="indigo-darken-2" class="mr-3 mt-1">mdi-lightbulb-on-outline</v-icon>
        <div>
          <div class="text-subtitle-2 font-weight-bold text-indigo-darken-4 mb-1">
            이용 안내
          </div>
          <div class="text-body-2 text-grey-darken-2">
            좌측 사이드바 메뉴를 클릭하면 상단에 탭이 추가되어 여러 작업을 동시에 열어두고 전환할 수 있습니다.
          </div>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getAuthUser, UserProfile } from '../utils/auth'

const router = useRouter()
const currentUser = ref<UserProfile | null>(null)

onMounted(() => {
  currentUser.value = getAuthUser()
})

const quickMenus = [
  {
    title: '한글책 읽은책 목록',
    desc: '한글 도서 독서 목록 및 기록',
    icon: 'mdi-book-open-variant',
    color: 'indigo-darken-1',
    path: '/korean-books'
  },
  {
    title: '영어책 읽은책 목록',
    desc: '영어 원서 및 리더스 독서 기록',
    icon: 'mdi-book-alphabet',
    color: 'blue-darken-2',
    path: '/english-books'
  },
  {
    title: '집중듣기 목록',
    desc: '오디오북 및 집중듣기 기록',
    icon: 'mdi-headphones',
    color: 'teal-darken-1',
    path: '/focus-listening'
  },
  {
    title: '흘려듣기 목록',
    desc: '일상 배경 오디오 흘려듣기',
    icon: 'mdi-music-note',
    color: 'cyan-darken-2',
    path: '/casual-listening'
  },
  {
    title: '학습활동 목록',
    desc: '영어 영상, 수학, 체험활동 기록',
    icon: 'mdi-school',
    color: 'deep-purple-darken-1',
    path: '/study-activity'
  },
  {
    title: '사용자 / 자녀 관리',
    desc: '프로필 및 자녀 계정 관리',
    icon: 'mdi-account-cog',
    color: 'blue-grey-darken-1',
    path: '/user-info'
  }
]

const goMenu = (path: string) => {
  router.push(path)
}
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-card {
  background: linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%);
  border-left: 5px solid #3f51b5;
}

.quick-card {
  transition: all 0.2s ease-in-out;
  border: 1px solid #e0e0e0;
}

.quick-card:hover {
  transform: translateY(-2px);
  border-color: #3f51b5;
}

.cursor-pointer {
  cursor: pointer;
}
</style>

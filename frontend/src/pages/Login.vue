<template>
  <div class="login-container">
    <v-card class="login-card elevation-8" rounded="lg">
      <!-- 헤더 로고 및 타이틀 -->
      <div class="login-header text-center">
        <v-avatar color="indigo-darken-3" size="64" class="mb-3">
          <v-icon size="36" color="white">mdi-book-open-page-variant</v-icon>
        </v-avatar>
        <h1 class="text-h5 font-weight-bold login-title">Study Activity</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          학습 기록 및 활동 관리 서비스에 로그인하세요.
        </p>
      </div>

      <!-- 에러 알림 -->
      <v-alert
        v-if="errorMessage"
        type="error"
        variant="tonal"
        density="compact"
        class="mb-4"
        closable
        @click:close="errorMessage = ''"
      >
        {{ errorMessage }}
      </v-alert>

      <!-- 로그인 폼 -->
      <v-form @submit.prevent="handleLogin" v-model="isFormValid">
        <v-text-field
          v-model="userId"
          label="아이디"
          placeholder="아이디를 입력하세요"
          prepend-inner-icon="mdi-account-outline"
          variant="outlined"
          density="comfortable"
          class="mb-2"
          :rules="[rules.required]"
          autofocus
          @keydown.enter="handleLogin"
        />

        <v-text-field
          v-model="password"
          label="비밀번호"
          placeholder="비밀번호를 입력하세요"
          prepend-inner-icon="mdi-lock-outline"
          :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
          :type="showPassword ? 'text' : 'password'"
          variant="outlined"
          density="comfortable"
          class="mb-3"
          :rules="[rules.required]"
          @click:append-inner="showPassword = !showPassword"
          @keydown.enter="handleLogin"
        />

        <v-btn
          type="submit"
          color="indigo-darken-3"
          size="large"
          block
          rounded="md"
          elevation="2"
          :loading="loading"
          class="font-weight-bold login-btn"
        >
          로그인
        </v-btn>
      </v-form>

      <!-- 테스트 계정 빠른 입력 안내 -->
      <div class="test-account-box mt-6 pa-3 rounded-lg">
        <div class="text-caption font-weight-bold text-grey-darken-2 mb-2 d-flex align-center">
          <v-icon size="small" class="mr-1" color="indigo">mdi-information-outline</v-icon>
          테스트 계정으로 빠른 입력:
        </div>
        <div class="d-flex flex-wrap gap-2">
          <v-chip
            size="small"
            color="primary"
            variant="tonal"
            class="mr-2 mb-1 cursor-pointer"
            @click="fillAccount('admin', 'admin123')"
          >
            관리자 (admin)
          </v-chip>
          <v-chip
            size="small"
            color="indigo"
            variant="tonal"
            class="mr-2 mb-1 cursor-pointer"
            @click="fillAccount('parent1', '1234')"
          >
            학부모 (parent1)
          </v-chip>
          <v-chip
            size="small"
            color="teal"
            variant="tonal"
            class="mb-1 cursor-pointer"
            @click="fillAccount('child1', '1234')"
          >
            자녀 (child1)
          </v-chip>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { setAuthUser, UserProfile } from '../utils/auth'

const router = useRouter()
const route = useRoute()

const userId = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const isFormValid = ref(true)

const rules = {
  required: (value: string) => !!value?.trim() || '필수 입력 항목입니다.'
}

// 테스트 계정 자동 입력
const fillAccount = (id: string, pw: string) => {
  userId.value = id
  password.value = pw
  errorMessage.value = ''
}

// 기본 테스트 계정 목업 데이터 (API 서버 미기동 시 오프라인 개발용 폴백)
const TEST_ACCOUNTS: Record<string, UserProfile & { pw: string }> = {
  admin: { USER_ID: 'admin', USER_NAME: '관리자', IS_CHILD: 'N', PARENT_ID: null, pw: 'admin123' },
  parent1: { USER_ID: 'parent1', USER_NAME: '학부모', IS_CHILD: 'N', PARENT_ID: null, pw: '1234' },
  child1: { USER_ID: 'child1', USER_NAME: '김아이', IS_CHILD: 'Y', PARENT_ID: 'parent1', pw: '1234' }
}

const handleLogin = async () => {
  if (!userId.value.trim() || !password.value.trim()) {
    errorMessage.value = '아이디와 비밀번호를 모두 입력해주세요.'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    // 1. Backend Pages Functions API (/api/login) 호출
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        USER_ID: userId.value.trim(),
        PASSWORD: password.value.trim()
      })
    })

    if (response.ok) {
      const result = await response.json()
      if (result.success && result.user) {
        setAuthUser(result.user)
        const redirectPath = (route.query.redirect as string) || '/'
        router.push(redirectPath)
        return
      } else {
        errorMessage.value = result.message || '로그인에 실패했습니다.'
      }
    } else {
      const errData = await response.json().catch(() => null)
      if (errData && errData.message) {
        errorMessage.value = errData.message
      } else {
        throw new Error('API 응답 실패')
      }
    }
  } catch (err) {
    // 2. 만약 로컬 백엔드 서버가 구동 중이 아닌 경우 오프라인 테스트 계정 확인
    const match = TEST_ACCOUNTS[userId.value.trim()]
    if (match && match.pw === password.value.trim()) {
      const user: UserProfile = {
        USER_ID: match.USER_ID,
        USER_NAME: match.USER_NAME,
        IS_CHILD: match.IS_CHILD,
        PARENT_ID: match.PARENT_ID
      }
      setAuthUser(user)
      const redirectPath = (route.query.redirect as string) || '/'
      router.push(redirectPath)
      return
    }

    errorMessage.value = '아이디 또는 비밀번호가 올바르지 않습니다.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  padding: 36px 32px;
}

.login-header {
  margin-bottom: 24px;
}

.login-title {
  color: #1a1a2e;
  letter-spacing: -0.5px;
}

.login-btn {
  height: 48px;
  font-size: 15px;
  letter-spacing: 0.5px;
}

.test-account-box {
  background-color: #f5f6fa;
  border: 1px dashed #c5cae9;
}

.cursor-pointer {
  cursor: pointer;
  user-select: none;
}
</style>

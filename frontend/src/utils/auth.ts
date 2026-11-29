export interface UserProfile {
  USER_ID: string
  USER_NAME: string
  IS_CHILD: string
  PARENT_ID?: string | null
}

const AUTH_KEY = 'study_activity_user'

/**
 * 로컬 스토리지에서 현재 로그인된 사용자 정보 반환
 */
export const getAuthUser = (): UserProfile | null => {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

/**
 * 로그인 성공 시 사용자 정보 저장
 */
export const setAuthUser = (user: UserProfile) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

/**
 * 로그아웃 시 사용자 정보 제거
 */
export const clearAuthUser = () => {
  localStorage.removeItem(AUTH_KEY)
}

/**
 * 인증 여부 확인
 */
export const isAuthenticated = (): boolean => {
  return !!getAuthUser()
}

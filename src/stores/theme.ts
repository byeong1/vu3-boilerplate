import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

/* 테마 설정 인터페이스 */
export interface ThemeConfig {
  mode: 'light' | 'dark'
  primaryColor: string
  accentColor: string
  backgroundColor: string
  surfaceColor: string
  textColor: string
  borderColor: string
}

/* 프리셋 테마 팔레트 */
export const THEME_PRESETS: Record<string, ThemeConfig> = {
  /* Light 테마들 */
  'light-blue': {
    mode: 'light',
    primaryColor: '#409EFF',
    accentColor: '#79bbff',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },
  'light-green': {
    mode: 'light',
    primaryColor: '#67C23A',
    accentColor: '#95d475',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },
  'light-purple': {
    mode: 'light',
    primaryColor: '#9C27B0',
    accentColor: '#ba68c8',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },
  'light-orange': {
    mode: 'light',
    primaryColor: '#E6A23C',
    accentColor: '#ebb563',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },
  'light-pink': {
    mode: 'light',
    primaryColor: '#F56C6C',
    accentColor: '#f89898',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },
  'light-cyan': {
    mode: 'light',
    primaryColor: '#17A2B8',
    accentColor: '#58c5d8',
    backgroundColor: '#ffffff',
    surfaceColor: '#f5f7fa',
    textColor: '#303133',
    borderColor: '#dcdfe6'
  },

  /* Dark 테마들 */
  'dark-blue': {
    mode: 'dark',
    primaryColor: '#409EFF',
    accentColor: '#337ecc',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  },
  'dark-green': {
    mode: 'dark',
    primaryColor: '#67C23A',
    accentColor: '#529b2e',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  },
  'dark-purple': {
    mode: 'dark',
    primaryColor: '#9C27B0',
    accentColor: '#7b1fa2',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  },
  'dark-orange': {
    mode: 'dark',
    primaryColor: '#E6A23C',
    accentColor: '#b8751f',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  },
  'dark-pink': {
    mode: 'dark',
    primaryColor: '#F56C6C',
    accentColor: '#c45656',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  },
  'dark-cyan': {
    mode: 'dark',
    primaryColor: '#17A2B8',
    accentColor: '#138396',
    backgroundColor: '#1d1d1d',
    surfaceColor: '#2d2d2d',
    textColor: '#e5e7eb',
    borderColor: '#4a4a4a'
  }
}

/* 로컬스토리지 키 */
const THEME_STORAGE_KEY = 'vue3-boilerplate-theme'

export const useThemeStore = defineStore('theme', () => {
  /* 현재 테마 설정 */
  const currentTheme = ref<ThemeConfig>(THEME_PRESETS['light-blue'])
  const customThemes = ref<Record<string, ThemeConfig>>({})
  
  /* 시스템 다크모드 감지 */
  const prefersDarkMode = ref(
    typeof window !== 'undefined' 
      ? window.matchMedia('(prefers-color-scheme: dark)').matches 
      : false
  )

  /* 현재 테마 키 추적 */
  const currentThemeKey = ref<string>('light-blue')
  
  /* 사용 가능한 모든 테마 */
  const availableThemes = computed(() => ({
    ...THEME_PRESETS,
    ...customThemes.value
  }))

  /* 라이트/다크 테마 목록 */
  const lightThemes = computed(() =>
    Object.entries(availableThemes.value)
      .filter(([_, theme]) => theme.mode === 'light')
      .reduce((acc, [key, theme]) => ({ ...acc, [key]: theme }), {})
  )

  const darkThemes = computed(() =>
    Object.entries(availableThemes.value)
      .filter(([_, theme]) => theme.mode === 'dark')
      .reduce((acc, [key, theme]) => ({ ...acc, [key]: theme }), {})
  )

  /* 테마 적용 함수 */
  const applyTheme = (theme: ThemeConfig) => {
    if (typeof document === 'undefined') return

    const root = document.documentElement
    root.style.setProperty('--el-color-primary', theme.primaryColor)
    root.style.setProperty('--el-color-primary-light-3', theme.accentColor)
    root.style.setProperty('--app-bg-color', theme.backgroundColor)
    root.style.setProperty('--app-surface-color', theme.surfaceColor)
    root.style.setProperty('--app-text-color', theme.textColor)
    root.style.setProperty('--app-border-color', theme.borderColor)

    /* RGB 변수 설정 (그라데이션용) */
    const surfaceColorRgb = hexToRgb(theme.surfaceColor)
    if (surfaceColorRgb) {
      root.style.setProperty('--app-surface-color-rgb', `${surfaceColorRgb.r}, ${surfaceColorRgb.g}, ${surfaceColorRgb.b}`)
    }

    /* body 클래스 업데이트 */
    document.body.classList.remove('light-mode', 'dark-mode')
    document.body.classList.add(`${theme.mode}-mode`)
  }

  /* HEX 색상을 RGB로 변환하는 유틸리티 함수 */
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  }

  /* 테마 변경 */
  const setTheme = (themeKey: string) => {
    const theme = availableThemes.value[themeKey]
    if (!theme) return

    currentTheme.value = theme
    currentThemeKey.value = themeKey
    applyTheme(theme)
    saveThemeToStorage()
  }

  /* 커스텀 테마 추가 */
  const addCustomTheme = (name: string, theme: ThemeConfig) => {
    const customKey = `custom-${name}`
    customThemes.value[customKey] = theme
    saveThemeToStorage()
    return customKey
  }

  /* 커스텀 테마 제거 */
  const removeCustomTheme = (themeKey: string) => {
    if (themeKey.startsWith('custom-')) {
      delete customThemes.value[themeKey]
      if (currentThemeKey.value === themeKey) {
        setTheme('light-blue')
      }
      saveThemeToStorage()
    }
  }

  /* 다크/라이트 모드 토글 */
  const toggleMode = () => {
    const currentMode = currentTheme.value.mode
    const targetMode = currentMode === 'light' ? 'dark' : 'light'
    
    /* 현재 색상과 가장 유사한 반대 모드 테마 찾기 */
    const currentColor = currentThemeKey.value.replace(/^(light|dark)-/, '')
    const targetThemeKey = `${targetMode}-${currentColor}`
    
    if (availableThemes.value[targetThemeKey]) {
      setTheme(targetThemeKey)
    } else {
      /* 기본 테마로 변경 */
      setTheme(targetMode === 'dark' ? 'dark-blue' : 'light-blue')
    }
  }

  /* 시스템 테마 자동 적용 */
  const useSystemTheme = () => {
    const systemMode = prefersDarkMode.value ? 'dark' : 'light'
    const currentColor = currentThemeKey.value.replace(/^(light|dark)-/, '')
    const systemThemeKey = `${systemMode}-${currentColor}`
    
    if (availableThemes.value[systemThemeKey]) {
      setTheme(systemThemeKey)
    } else {
      setTheme(systemMode === 'dark' ? 'dark-blue' : 'light-blue')
    }
  }

  /* 로컬스토리지에 저장 */
  const saveThemeToStorage = () => {
    if (typeof localStorage === 'undefined') return
    
    const themeData = {
      currentThemeKey: currentThemeKey.value,
      customThemes: customThemes.value
    }
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(themeData))
  }

  /* 로컬스토리지에서 불러오기 */
  const loadThemeFromStorage = () => {
    if (typeof localStorage === 'undefined') return

    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY)
      if (stored) {
        const themeData = JSON.parse(stored)
        
        /* 커스텀 테마 복원 */
        if (themeData.customThemes) {
          customThemes.value = themeData.customThemes
        }
        
        /* 저장된 테마 적용 */
        if (themeData.currentThemeKey && availableThemes.value[themeData.currentThemeKey]) {
          setTheme(themeData.currentThemeKey)
        }
      }
    } catch (error) {
      console.warn('[Theme] 저장된 테마 불러오기 실패:', error)
    }
  }

  /* 시스템 다크모드 변경 감지 */
  if (typeof window !== 'undefined') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', (e) => {
      prefersDarkMode.value = e.matches
    })
  }

  /* 테마 변경 시 자동 적용 */
  watch(currentTheme, (newTheme) => {
    applyTheme(newTheme)
  }, { immediate: true })

  /* 초기화 */
  const init = () => {
    loadThemeFromStorage()
    if (!currentThemeKey.value) {
      /* 시스템 테마 기본 사용 */
      useSystemTheme()
    }
  }

  return {
    /* 상태 */
    currentTheme,
    currentThemeKey,
    customThemes,
    prefersDarkMode,
    
    /* 계산된 값 */
    availableThemes,
    lightThemes,
    darkThemes,
    
    /* 액션 */
    setTheme,
    addCustomTheme,
    removeCustomTheme,
    toggleMode,
    useSystemTheme,
    applyTheme,
    init
  }
})
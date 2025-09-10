import { computed } from 'vue'
import { useThemeStore } from '#/stores/theme'

/* 테마 관련 유틸리티 컴포저블 */
export const useTheme = () => {
  const themeStore = useThemeStore()

  /* 현재 테마 정보 */
  const isDarkMode = computed(() => themeStore.currentTheme.mode === 'dark')
  const isLightMode = computed(() => themeStore.currentTheme.mode === 'light')
  
  /* 테마 색상 헬퍼 */
  const getThemeColor = (colorKey: keyof typeof themeStore.currentTheme) => {
    return computed(() => themeStore.currentTheme[colorKey])
  }

  /* CSS 변수 이름 반환 */
  const getCSSVariable = (varName: string) => {
    return computed(() => `var(--${varName})`)
  }

  /* 색상 명도 계산 (텍스트 색상 자동 결정용) */
  const getLuminance = (hex: string): number => {
    const rgb = hexToRgb(hex)
    if (!rgb) return 0

    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
      c = c / 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })

    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  /* 색상 대비 계산 */
  const getContrast = (color1: string, color2: string): number => {
    const lum1 = getLuminance(color1)
    const lum2 = getLuminance(color2)
    const brightest = Math.max(lum1, lum2)
    const darkest = Math.min(lum1, lum2)
    return (brightest + 0.05) / (darkest + 0.05)
  }

  /* 최적의 텍스트 색상 반환 */
  const getOptimalTextColor = (backgroundColor: string): string => {
    const whiteContrast = getContrast(backgroundColor, '#ffffff')
    const blackContrast = getContrast(backgroundColor, '#000000')
    return whiteContrast > blackContrast ? '#ffffff' : '#000000'
  }

  /* HEX to RGB 변환 */
  const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  }

  /* RGB to HEX 변환 */
  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => {
      const hex = Math.round(x).toString(16)
      return hex.length === 1 ? "0" + hex : hex
    }).join("")
  }

  /* HSL to HEX 변환 */
  const hslToHex = (h: number, s: number, l: number): string => {
    l /= 100
    const a = s * Math.min(l, 1 - l) / 100
    const f = (n: number) => {
      const k = (n + h / 30) % 12
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
      return Math.round(255 * color)
    }
    return rgbToHex(f(0), f(8), f(4))
  }

  /* 색상 밝기 조절 */
  const lightenColor = (hex: string, amount: number): string => {
    const rgb = hexToRgb(hex)
    if (!rgb) return hex

    const { r, g, b } = rgb
    return rgbToHex(
      Math.min(255, Math.round(r + (255 - r) * amount)),
      Math.min(255, Math.round(g + (255 - g) * amount)),
      Math.min(255, Math.round(b + (255 - b) * amount))
    )
  }

  /* 색상 어둡게 조절 */
  const darkenColor = (hex: string, amount: number): string => {
    const rgb = hexToRgb(hex)
    if (!rgb) return hex

    const { r, g, b } = rgb
    return rgbToHex(
      Math.max(0, Math.round(r * (1 - amount))),
      Math.max(0, Math.round(g * (1 - amount))),
      Math.max(0, Math.round(b * (1 - amount)))
    )
  }

  /* 유사한 색상 생성 */
  const generateSimilarColor = (baseColor: string, variation: number = 0.1): string => {
    return Math.random() > 0.5 
      ? lightenColor(baseColor, variation)
      : darkenColor(baseColor, variation)
  }

  /* 보색 생성 */
  const getComplementaryColor = (hex: string): string => {
    const rgb = hexToRgb(hex)
    if (!rgb) return hex

    return rgbToHex(255 - rgb.r, 255 - rgb.g, 255 - rgb.b)
  }

  /* 색상 팔레트 생성 */
  const generateColorPalette = (baseColor: string, count: number = 5): string[] => {
    const palette: string[] = [baseColor]
    
    for (let i = 1; i < count; i++) {
      const variation = (i / count) * 0.5
      palette.push(
        i % 2 === 0 
          ? lightenColor(baseColor, variation)
          : darkenColor(baseColor, variation)
      )
    }
    
    return palette
  }

  /* 테마 미리보기용 스타일 생성 */
  const generatePreviewStyle = (theme: any) => {
    return {
      '--preview-primary': theme.primaryColor,
      '--preview-accent': theme.accentColor,
      '--preview-bg': theme.backgroundColor,
      '--preview-surface': theme.surfaceColor,
      '--preview-text': theme.textColor,
      '--preview-border': theme.borderColor
    }
  }

  return {
    /* 상태 */
    isDarkMode,
    isLightMode,
    
    /* 유틸리티 */
    getThemeColor,
    getCSSVariable,
    getLuminance,
    getContrast,
    getOptimalTextColor,
    
    /* 색상 변환 */
    hexToRgb,
    rgbToHex,
    hslToHex,
    
    /* 색상 조작 */
    lightenColor,
    darkenColor,
    generateSimilarColor,
    getComplementaryColor,
    generateColorPalette,
    
    /* UI 헬퍼 */
    generatePreviewStyle
  }
}
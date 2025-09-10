import { useThemeStore } from '#/stores/theme'

export const ThemaService = () => {
    const themeStore = useThemeStore()

    const initialize = () => themeStore.init()

    return { initialize }
}

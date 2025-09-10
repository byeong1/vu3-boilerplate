export const PWAService = () => {
    const initialize = () => {
        /* PWA 설치 감지 및 추가 최적화 */
        if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
            /* PWA 모드에서 추가 최적화 */
            document.body.classList.add('pwa-mode')

            /* iOS Safari에서 뒤로가기 제스처 방지 */
            if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
            document.body.style.overscrollBehavior = 'none'
            }
        }

        /* 페이지 가시성 변경 시 기본 최적화만 유지 */
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && window.matchMedia('(display-mode: standalone)').matches) {
            /* PWA 모드에서만 필요한 경우 최소한의 처리 */
            setTimeout(() => {
                window.scrollTo(0, 1)
            }, 100)
            }
        })
    }

    return { initialize }
}

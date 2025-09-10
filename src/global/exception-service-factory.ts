/**
 * Exception Service Factory
 * 전역 예외 처리 서비스를 함수형으로 구현
 */

import type { LoggerService } from './logger-service-factory'

export interface ExceptionInfo {
  message: string
  stack?: string
  component?: string
  timestamp: number
  userAgent?: string
  url?: string
}

export interface ExceptionService {
  setupGlobalHandlers: () => void
  handleVueError: (error: unknown, instance: any, info: string) => void
  handlePromiseRejection: (reason: any) => void
  handleJavaScriptError: (error: ErrorEvent) => void
  reportError: (error: ExceptionInfo) => void
}

/**
 * Exception Service Factory Function
 * Vue 에러, Promise 거부, JavaScript 런타임 에러 등을 중앙 집중식으로 처리
 */
export const createExceptionService = (logger?: LoggerService): ExceptionService => {
  const isDev = import.meta.env.DEV

  const createExceptionInfo = (
    message: string,
    error?: Error | unknown,
    component?: string
  ): ExceptionInfo => {
    const info: ExceptionInfo = {
      message,
      timestamp: Date.now(),
      userAgent: navigator?.userAgent,
      url: window?.location?.href
    }

    if (error instanceof Error) {
      info.stack = error.stack
    }

    if (component) {
      info.component = component
    }

    return info
  }

  const reportError = (error: ExceptionInfo): void => {
    logger?.error(`예외 발생: ${error.message}`, new Error(error.stack))

    // 운영 환경에서 에러 모니터링 서비스로 전송
    if (!isDev) {
      sendToErrorMonitoring(error)
    }
  }

  const handleVueError = (error: unknown, instance: any, info: string): void => {
    const componentName = instance?.$options?.name ||
                         instance?.$options?.__name ||
                         'UnknownComponent'

    let errorMessage = 'Vue 컴포넌트 에러'
    if (error instanceof Error) {
      errorMessage = error.message
    } else if (typeof error === 'string') {
      errorMessage = error
    }

    const exceptionInfo = createExceptionInfo(
      `${errorMessage} (${info})`,
      error,
      componentName
    )

    reportError(exceptionInfo)
  }

  const handlePromiseRejection = (reason: any): void => {
    let errorMessage = '처리되지 않은 Promise 거부'
    if (reason instanceof Error) {
      errorMessage = reason.message
    } else if (typeof reason === 'string') {
      errorMessage = reason
    } else if (reason && typeof reason === 'object') {
      errorMessage = reason.message || JSON.stringify(reason)
    }

    const exceptionInfo = createExceptionInfo(errorMessage, reason)
    reportError(exceptionInfo)
  }

  const handleJavaScriptError = (errorEvent: ErrorEvent): void => {
    const exceptionInfo = createExceptionInfo(
      errorEvent.message,
      new Error(`${errorEvent.message} at ${errorEvent.filename}:${errorEvent.lineno}:${errorEvent.colno}`)
    )

    reportError(exceptionInfo)
  }

  const setupGlobalHandlers = (): void => {
    if (typeof window === 'undefined') return

    // 처리되지 않은 Promise 거부 에러
    window.addEventListener('unhandledrejection', (event) => {
      handlePromiseRejection(event.reason)
      // 기본 동작 방지 (콘솔에 에러 출력 방지)
      event.preventDefault()
    })

    // JavaScript 런타임 에러
    window.addEventListener('error', (event) => {
      handleJavaScriptError(event)
    })

    // 리소스 로드 에러 (이미지, 스크립트 등)
    window.addEventListener('error', (event) => {
      if (event.target !== window) {
        const target = event.target as HTMLElement
        const tagName = target.tagName?.toLowerCase()
        const src = (target as any).src || (target as any).href

        const exceptionInfo = createExceptionInfo(
          `리소스 로드 실패: ${tagName} - ${src}`
        )

        reportError(exceptionInfo)
      }
    }, true) // capture phase에서 처리

    logger?.info('전역 예외 핸들러가 설정되었습니다.')
  }

  // 에러 모니터링 서비스 전송 (향후 Sentry, DataDog 등 연동)
  const sendToErrorMonitoring = (error: ExceptionInfo): void => {
    // TODO: 실제 에러 모니터링 서비스 연동
    console.warn('에러 모니터링 서비스 연동 필요:', error)

    // 예시: Sentry, DataDog, LogRocket 등으로 전송
    // try {
    //   Sentry.captureException(new Error(error.message), {
    //     tags: {
    //       component: error.component,
    //       url: error.url
    //     },
    //     extra: error
    //   })
    // } catch (e) {
    //   logger?.error('에러 모니터링 서비스 전송 실패', e)
    // }
  }

  return {
    setupGlobalHandlers,
    handleVueError,
    handlePromiseRejection,
    handleJavaScriptError,
    reportError
  }
}

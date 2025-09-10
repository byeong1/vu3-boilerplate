/**
 * Global Services Composables
 * 전역 서비스들에 편리하게 접근할 수 있는 composable 함수들
 */

import {
  ExceptionServiceKey,
  HttpServiceKey,
  LoggerServiceKey,
  type GlobalServices
} from '#/types/services'
import type { ExceptionService } from '#/global/exception-service-factory'
import type { HttpService } from '#/global/http-service-factory'
import type { LoggerService } from '#/global/logger-service-factory'
import { inject } from 'vue'

/**
 * Logger Service Composable
 * 로거 서비스에 접근하는 composable
 */
export const useLogger = (): LoggerService => {
  const logger = inject(LoggerServiceKey)

  if (!logger) {
    throw new Error(
      'Logger service not provided. Make sure to provide LoggerService in your app setup.'
    )
  }

  return logger
}

/**
 * HTTP Service Composable
 * HTTP 서비스에 접근하는 composable
 */
export const useHttp = (): HttpService => {
  const http = inject(HttpServiceKey)

  if (!http) {
    throw new Error(
      'HTTP service not provided. Make sure to provide HttpService in your app setup.'
    )
  }

  return http
}

/**
 * Exception Service Composable
 * 예외 처리 서비스에 접근하는 composable
 */
export const useException = (): ExceptionService => {
  const exception = inject(ExceptionServiceKey)

  if (!exception) {
    throw new Error(
      'Exception service not provided. Make sure to provide ExceptionService in your app setup.'
    )
  }

  return exception
}

/**
 * All Global Services Composable
 * 모든 전역 서비스를 한번에 가져오는 composable
 */
export const useGlobalServices = (): GlobalServices => {
  return {
    logger: useLogger(),
    http: useHttp(),
    exception: useException()
  }
}

/**
 * Safe Global Services Composables
 * 서비스가 제공되지 않았을 때 undefined를 반환하는 안전한 버전
 */

export const useLoggerSafe = (): LoggerService | undefined => {
  return inject(LoggerServiceKey, undefined)
}

export const useHttpSafe = (): HttpService | undefined => {
  return inject(HttpServiceKey, undefined)
}

export const useExceptionSafe = (): ExceptionService | undefined => {
  return inject(ExceptionServiceKey, undefined)
}

/**
 * Service Availability Check Composable
 * 서비스들의 사용 가능 여부를 확인하는 composable
 */
export const useServiceAvailability = () => {
  const logger = useLoggerSafe()
  const http = useHttpSafe()
  const exception = useExceptionSafe()

  return {
    hasLogger: !!logger,
    hasHttp: !!http,
    hasException: !!exception,
    hasAllServices: !!(logger && http && exception)
  }
}

/**
 * API Request Composable
 * HTTP 서비스를 사용한 API 요청 헬퍼 composable
 */
export const useApiRequest = () => {
  const http = useHttp()
  const logger = useLogger()

  const apiGet = async <T = any>(url: string): Promise<T | null> => {
    try {
      logger.debug(`API GET 요청: ${url}`)
      const data = await http.get<T>(url)
      logger.debug(`API GET 응답: ${url}`)
      return data
    } catch (error) {
      logger.error(`API GET 실패: ${url}`, error instanceof Error ? error : undefined)
      return null
    }
  }

  const apiPost = async <T = any>(url: string, data: any): Promise<T | null> => {
    try {
      logger.debug(`API POST 요청: ${url}`)
      const result = await http.post<T>(url, data)
      logger.debug(`API POST 응답: ${url}`)
      return result
    } catch (error) {
      logger.error(`API POST 실패: ${url}`, error instanceof Error ? error : undefined)
      return null
    }
  }

  const apiPut = async <T = any>(url: string, data: any): Promise<T | null> => {
    try {
      logger.debug(`API PUT 요청: ${url}`)
      const result = await http.put<T>(url, data)
      logger.debug(`API PUT 응답: ${url}`)
      return result
    } catch (error) {
      logger.error(`API PUT 실패: ${url}`, error instanceof Error ? error : undefined)
      return null
    }
  }

  const apiDelete = async <T = any>(url: string): Promise<T | null> => {
    try {
      logger.debug(`API DELETE 요청: ${url}`)
      const result = await http.delete<T>(url)
      logger.debug(`API DELETE 응답: ${url}`)
      return result
    } catch (error) {
      logger.error(`API DELETE 실패: ${url}`, error instanceof Error ? error : undefined)
      return null
    }
  }

  return {
    get: apiGet,
    post: apiPost,
    put: apiPut,
    delete: apiDelete
  }
}

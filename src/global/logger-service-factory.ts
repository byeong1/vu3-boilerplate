/**
 * Logger Service Factory
 */

export interface LogLevel {
    DEBUG: 'debug'
    INFO: 'info'
    WARN: 'warn'
    ERROR: 'error'
  }

  export interface LogEntry {
    level: keyof LogLevel
    message: string
    timestamp: number
    args?: any[]
    error?: Error
  }

  export interface LoggerService {
    debug: (message: string, ...args: any[]) => void
    info: (message: string, ...args: any[]) => void
    warn: (message: string, ...args: any[]) => void
    error: (message: string, error?: Error, ...args: any[]) => void
    getHistory: () => LogEntry[]
    setLevel: (level: keyof LogLevel) => void
  }

  /**
   * Logger Service Factory Function
   * 개발/운영 환경별 로그 레벨 관리 및 히스토리 기능 제공
   */
  export const createLoggerService = (): LoggerService => {
    const isDev = import.meta.env.DEV
    const logHistory: LogEntry[] = []
    let currentLevel: keyof LogLevel = isDev ? 'DEBUG' : 'INFO'

    const levels: Record<keyof LogLevel, number> = {
      DEBUG: 0,
      INFO: 1,
      WARN: 2,
      ERROR: 3
    }

    const shouldLog = (level: keyof LogLevel): boolean => {
      return levels[level] >= levels[currentLevel]
    }

    const addToHistory = (entry: LogEntry): void => {
      logHistory.push(entry)
      // 메모리 관리: 최근 1000개 로그만 유지
      if (logHistory.length > 1000) {
        logHistory.shift()
      }
    }

    const debug = (message: string, ...args: any[]): void => {
      if (!shouldLog('DEBUG')) return

      const entry: LogEntry = {
        level: 'DEBUG',
        message,
        timestamp: Date.now(),
        args
      }

      addToHistory(entry)
      console.log(`🐛 [DEBUG] ${message}`, ...args)
    }

    const info = (message: string, ...args: any[]): void => {
      if (!shouldLog('INFO')) return

      const entry: LogEntry = {
        level: 'INFO',
        message,
        timestamp: Date.now(),
        args
      }

      addToHistory(entry)
      console.info(`[INFO] ${message}`, ...args)
    }

    const warn = (message: string, ...args: any[]): void => {
      if (!shouldLog('WARN')) return

      const entry: LogEntry = {
        level: 'WARN',
        message,
        timestamp: Date.now(),
        args
      }

      addToHistory(entry)
      console.warn(`[WARN] ${message}`, ...args)
    }

    const error = (message: string, err?: Error, ...args: any[]): void => {
      if (!shouldLog('ERROR')) return

      const entry: LogEntry = {
        level: 'ERROR',
        message,
        timestamp: Date.now(),
        args,
        error: err
      }

      addToHistory(entry)
      console.error(`[ERROR] ${message}`, err, ...args)

      // 운영 환경에서 에러 모니터링 서비스로 전송
      if (!isDev && err) {
        sendToErrorMonitoring(message, err)
      }
    }

    const getHistory = (): LogEntry[] => {
      return [...logHistory]
    }

    const setLevel = (level: keyof LogLevel): void => {
      currentLevel = level
      info(`로그 레벨이 ${level}로 변경되었습니다.`)
    }

    // 에러 모니터링 서비스 전송 (향후 Sentry, DataDog 등 연동)
    const sendToErrorMonitoring = (message: string, error: Error): void => {
      // TODO: 실제 에러 모니터링 서비스 연동
      console.warn('에러 모니터링 서비스 연동 필요:', { message, error })
    }

    return {
      debug,
      info,
      warn,
      error,
      getHistory,
      setLevel
    }
  }

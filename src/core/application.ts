import AppComponent from '#/App.vue'
import router from '#/router'
import { createPinia } from 'pinia'
import { createApp, type App } from 'vue'

import {
  ExceptionServiceKey, HttpServiceKey, LoggerServiceKey
} from '#/types/services'

import { createExceptionService, type ExceptionService } from '#/global/exception-service-factory'
import { createHttpService, type HttpService } from '#/global/http-service-factory'
import { createLoggerService, type LoggerService } from '#/global/logger-service-factory'

import { PWAService } from '#/configs/PWA-config'
import { ThemaService } from '#/configs/thema-config'

import '#/styles/main.css'
import '#/styles/themes.css'

class Application {
  private PREFIX: string = 'VUE3 BOLIER PLATE APPLECATION';

  private app!: App
  private logger!: LoggerService
  private httpService!: HttpService
  private exceptionService!: ExceptionService

  constructor() {
    this.logger = createLoggerService();
    this.logger.info(`[${this.PREFIX}] complete logger initialize`)

    this.httpService = createHttpService(this.logger);
    this.logger.info(`[${this.PREFIX}] complete http initialize`)


    this.exceptionService = createExceptionService(this.logger);
    this.exceptionService.setupGlobalHandlers()
    this.logger.info(`[${this.PREFIX}] complete exception initialize`)
  }

  public setupVue(): void {

    this.app = createApp(AppComponent)
    this.logger.info(`[${this.PREFIX}] complete vue initialize`)

    this.app.use(createPinia())
    this.logger.info(`[${this.PREFIX}] complete pinia initialize`)

    this.app.use(router)
    this.logger.info(`[${this.PREFIX}] complete router initialize`)

    /* 모든 서비스 Vue 앱에 provide */
    this.app.provide(LoggerServiceKey, this.logger)
    this.app.provide(HttpServiceKey, this.httpService)
    this.app.provide(ExceptionServiceKey, this.exceptionService)
    this.logger.info(`[${this.PREFIX}] complete services provide`)

    /* Vue 에러 핸들러 설정 */
    this.app.config.errorHandler = (error, instance, info) => {
      this.exceptionService.handleVueError(error, instance, info)
    }
    this.logger.info(`[${this.PREFIX}] complete vue error handler setup`)
  }

  public setupThema(): void {
    ThemaService().initialize()
  }

  public setupPWA(): void {
    PWAService().initialize()
  }

  public mount(selector: string = '#app'): void {
    this.app.mount(selector)
  }
}

export { Application }

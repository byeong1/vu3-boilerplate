#!/usr/bin/env node

/**
 * 개발 서버 실행 스크립트
 * src/env/.env.development 파일을 로드하고 vite 개발 서버를 실행합니다.
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const PREFIX = 'DEVELOPMENT';

/* 프로젝트 루트 경로 */
const rootPath = path.resolve(__dirname, '..');
const envPath = path.join(rootPath, 'src/env/.env.development');

console.log(`[${PREFIX}] Vue3 Boilerplate - Development Server Starting...`);
console.log(`[${PREFIX}] Root: ${rootPath}`);
console.log(`[${PREFIX}] Env File: ${envPath}`);

/* 환경 파일 존재 확인 */
if (!fs.existsSync(envPath)) {
  console.error(`[${PREFIX}] Development environment file not found: ${envPath}`);
  process.exit(1);
}

/* 환경변수 파일 로드 */
try {
  require('dotenv').config({ path: envPath });
  console.log(`[${PREFIX}] Environment variables loaded from: ${envPath}`);

  /* 로드된 주요 환경변수 표시 */
  console.log(`[${PREFIX}] Environment Variables:`);
  console.log(`[${PREFIX}]  - VITE_APP_TITLE: ${process.env.VITE_APP_TITLE}`);
  console.log(`[${PREFIX}]  - VITE_APP_VERSION: ${process.env.VITE_APP_VERSION}`);
  console.log(`[${PREFIX}]  - APP_PORT: ${process.env.APP_PORT}`);
  console.log(`[${PREFIX}]  - VITE_APP_API_URL: ${process.env.VITE_APP_API_URL}`);

} catch (error) {
  console.error(`[${PREFIX}] Failed to load environment file: ${error.message}`);
  process.exit(1);
}

/* Vite 개발 서버 실행 */
try {
  console.log(`\n[${PREFIX}] Starting Vite development server...\n`);

  /* vite 명령어 실행 (상속된 환경변수 사용) */
  execSync('npx vite', {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });

} catch (error) {
  console.error(`[${PREFIX}] Failed to start development server: ${error.message}`);
  process.exit(1);
}

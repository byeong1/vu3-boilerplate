#!/usr/bin/env node

/**
 * 프로덕션 빌드 및 실행 스크립트
 * src/env/.env.production 파일을 로드하고 빌드 후 프리뷰 서버를 실행합니다.
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const PREFIX = 'PRODUCTION';

/* 프로젝트 루트 경로 */
const rootPath = path.resolve(__dirname, '..');
const envPath = path.join(rootPath, 'src/env/.env.production');
const distPath = path.join(rootPath, 'dist');

console.log(`[${PREFIX}] Vue3 Boilerplate - Production Build & Serve...`);
console.log(`[${PREFIX}] Root: ${rootPath}`);
console.log(`[${PREFIX}] Env File: ${envPath}`);
console.log(`[${PREFIX}] Build Output: ${distPath}`);

/* 환경 파일 존재 확인 */
if (!fs.existsSync(envPath)) {
  console.error(`[${PREFIX}] Production environment file not found: ${envPath}`);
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

/* 기존 빌드 폴더 정리 */
if (fs.existsSync(distPath)) {
  console.log(`\n[${PREFIX}] Cleaning existing build directory: ${distPath}`);
  fs.rmSync(distPath, { recursive: true, force: true });
  console.log(`[${PREFIX}] Build directory cleaned successfully`);
}

console.log(`\n[${PREFIX}] Building production bundle...`);

try {
  /* TypeScript 타입 검사 */
  console.log(`[${PREFIX}] Running TypeScript type checking...`);
  execSync('npx vue-tsc --noEmit', {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });

  /* 프로덕션 빌드 */
  execSync('npx vite build', {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });

  console.log(`[${PREFIX}] Build completed successfully!`);

} catch (error) {
  console.error(`[${PREFIX}] Build failed: ${error.message}`);
  process.exit(1);
}

/* 프로덕션 프리뷰 서버 실행 */
try {
  console.log(`\n[${PREFIX}] Starting production preview server...`);
  console.log(`[${PREFIX}] Server will start on port: ${process.env.APP_PORT || 4173}`);
  console.log(`[${PREFIX}] Press Ctrl+C to stop the server\n`);

  /* vite preview 명령어 실행 */
  execSync(`npx vite preview --port ${process.env.APP_PORT || 4173} --host`, {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });

} catch (error) {
  if (error.signal === 'SIGINT') {
    console.log(`\n[${PREFIX}] Production server stopped by user`);
    process.exit(0);
  } else {
    console.error(`[${PREFIX}] Failed to start production server: ${error.message}`);
    process.exit(1);
  }
}

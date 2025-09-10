#!/usr/bin/env node

/**
 * 프로덕션 빌드 스크립트
 * src/env/.env.production 파일을 로드하고 프로덕션 빌드를 실행합니다.
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const PREFIX = 'BUILD';

/* 프로젝트 루트 경로 */
const rootPath = path.resolve(__dirname, '..');
const envPath = path.join(rootPath, 'src/env/.env.production');
const distPath = path.join(rootPath, 'dist');

console.log(`[${PREFIX}] Vue3 Boilerplate - Production Build Starting...`);
console.log(`[${PREFIX}] Root: ${rootPath}`);
console.log(`[${PREFIX}] Env File: ${envPath}`);
console.log(`[${PREFIX}] Output: ${distPath}`);

/* 환경 파일 존재 확인 */
if (!fs.existsSync(envPath)) {
  console.error(`[${PREFIX}] Production environment file not found: ${envPath}`);
  process.exit(1);
}

/* 기존 빌드 폴더 정리 */
if (fs.existsSync(distPath)) {
  console.log(`[${PREFIX}] Cleaning existing build directory...`);
  try {
    fs.rmSync(distPath, { recursive: true, force: true });
    console.log(`[${PREFIX}] Build directory cleaned`);
  } catch (error) {
    console.warn(`[${PREFIX}] Failed to clean build directory: ${error.message}`);
  }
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

/* TypeScript 타입 검사 및 빌드 실행 */
try {
  console.log(`\n[${PREFIX}] Running TypeScript type checking...`);
  execSync('npx vue-tsc --noEmit', {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });
  console.log(`[${PREFIX}] TypeScript type checking passed`);

  console.log(`\n[${PREFIX}] Building production bundle...`);
  execSync('npx vite build', {
    stdio: 'inherit',
    cwd: rootPath,
    env: process.env
  });

  console.log(`\n[${PREFIX}] Production build completed successfully!`);
  console.log(`[${PREFIX}] Output directory: ${distPath}`);

  /* 빌드 결과 정보 표시 */
  if (fs.existsSync(distPath)) {
    const stats = fs.statSync(distPath);
    console.log(`[${PREFIX}] Build completed at: ${stats.mtime.toLocaleString()}`);
  }

} catch (error) {
  console.error(`[${PREFIX}] Build failed: ${error.message}`);
  process.exit(1);
}

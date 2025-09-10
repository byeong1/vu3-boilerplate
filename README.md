# Vue 3 Boilerplate

Vue 3 + TypeScript + Pinia + Element Plus 기반의 현대적인 프론트엔드 보일러플레이트입니다.

## 🚀 기술 스택

- **Vue 3** - Composition API와 `<script setup>` 문법
- **TypeScript** - 타입 안전성 보장
- **Vite** - 빠른 개발 서버와 번들링
- **Vue Router 4** - SPA 라우팅
- **Pinia** - 현대적인 상태 관리
- **Element Plus** - 풍부한 UI 컴포넌트 라이브러리 (트리 셰이킹 최적화)
- **Prettier** - 코드 포맷팅

## 📦 설치 및 실행

### 요구사항
- Node.js 18+
- Yarn 1.22+

### 설치
```bash
# 의존성 설치
yarn install
```

### 실행
```bash
# 개발 서버 실행
yarn start:dev

# 프로덕션 빌드
yarn start:build

# 프로덕션 빌드 + 서버 실행
yarn start:prod

# 타입 체크
yarn type-check

# 코드 포맷팅
yarn format
```

## 📁 프로젝트 구조

```
vue3-boilerplate/
├── public/                 # 정적 파일
├── scripts/               # 커스텀 빌드 스크립트
│   ├── development.js     # 개발 서버 실행
│   ├── build.js          # 프로덕션 빌드
│   └── production.js     # 빌드 + 프리뷰 서버
├── src/
│   ├── components/        # 공통 컴포넌트
│   ├── views/            # 페이지 컴포넌트
│   ├── stores/           # Pinia 스토어
│   ├── router/           # Vue Router 설정
│   ├── env/              # 환경변수 파일
│   │   ├── .env.development
│   │   └── .env.production
│   ├── assets/           # 이미지, 스타일 등
│   ├── App.vue
│   └── main.ts
├── package.json
├── vite.config.ts        # #/* 경로 별칭, 번들 최적화
├── tsconfig.json         # 상세 주석, 엄격한 타입 검사
├── tsconfig.node.json
└── README.md
```

## 🎯 주요 특징

### Vue 3 Composition API
- `<script setup>` 문법 사용
- 반응형 데이터와 computed 속성
- 생명주기 훅 활용

### TypeScript 지원
- 강력한 타입 시스템
- IDE 자동완성 및 에러 검출
- 컴포넌트 props 타입 안전성

### Pinia 상태 관리
- 직관적인 스토어 정의
- TypeScript 완벽 지원
- Vue DevTools 통합

### Element Plus UI
- 풍부한 컴포넌트 라이브러리
- 반응형 디자인 지원
- 테마 커스터마이징 가능

### 개발 도구 및 최적화
- Vite 빠른 HMR 및 번들 최적화
- Element Plus 트리 셰이킹으로 번들 크기 최소화
- 라우트별 코드 분할 (Dynamic Imports)
- 환경별 설정 관리
- Prettier 자동 포맷팅

## 🔧 설정

### Vite 설정
- 경로 별칭: `#/*` → `src/*`
- 환경별 소스맵 설정
- Manual Chunks로 번들 분리 (vendor, ui)
- 번들 크기 경고 임계값: 600KB

### 환경변수 설정
- 개발: `src/env/.env.development`
- 프로덕션: `src/env/.env.production`
- Vite 환경변수 (`VITE_*`) 자동 주입

### TypeScript 설정
- 상세 주석으로 모든 옵션 설명
- 엄격한 타입 검사 활성화
- 경로 매핑: `#/*` 별칭 지원
- Vue SFC 타입 지원 및 소스맵 설정

### 빌드 스크립트
- 커스텀 Node.js 스크립트로 환경변수 로딩
- TypeScript 타입 검사 + Vite 빌드 통합
- 프로덕션 빌드 시 자동 dist 폴더 정리

## 📚 사용 예제

### Pinia 스토어 사용
```typescript
import { useCounterStore } from '#/stores/counter'

const counter = useCounterStore()
counter.increment()
```

### Element Plus 컴포넌트 (트리 셰이킹)
```vue
<template>
  <el-button type="primary" @click="handleClick">
    <el-icon><Plus /></el-icon>
    클릭
  </el-button>
</template>

<script setup lang="ts">
import { ElButton, ElIcon } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const handleClick = () => {
  console.log('Button clicked!')
}
</script>
```

### Vue Router 사용
```typescript
import { useRouter } from 'vue-router'

const router = useRouter()
router.push('/about')
```

### 환경변수 사용
```typescript
/* Vue 컴포넌트 내에서 */
const apiUrl = import.meta.env.VITE_APP_API_URL
const appTitle = import.meta.env.VITE_APP_TITLE
```

---

**Happy Coding! 🚀**

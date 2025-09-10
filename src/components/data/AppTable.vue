<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElTable, ElTableColumn, ElPagination, ElInput, ElEmpty, ElTag, ElTooltip } from 'element-plus'
import { Search, Refresh, Download, Filter } from '@element-plus/icons-vue'

/* Element Plus 스타일 */
import 'element-plus/es/components/table/style/css'
import 'element-plus/es/components/table-column/style/css'
import 'element-plus/es/components/pagination/style/css'
import 'element-plus/es/components/input/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/empty/style/css'
import 'element-plus/es/components/tag/style/css'
import 'element-plus/es/components/tooltip/style/css'

import AppButton from '../common/AppButton.vue'
import AppLoading from '../common/AppLoading.vue'

/* 타입 정의 */
export interface TableColumn {
  /** 컬럼 키 */
  key: string
  /** 컬럼 라벨 */
  label: string
  /** 컬럼 너비 */
  width?: string | number
  /** 최소 너비 */
  minWidth?: string | number
  /** 정렬 가능 여부 */
  sortable?: boolean
  /** 필터 가능 여부 */
  filterable?: boolean
  /** 렌더링 타입 */
  type?: 'text' | 'number' | 'date' | 'tag' | 'link' | 'action' | 'custom'
  /** 정렬 우선순위 */
  sortOrders?: Array<'ascending' | 'descending' | null>
  /** 셀 클래스명 */
  className?: string | ((row: any, column: TableColumn, cellValue: any, index: number) => string)
  /** 헤더 클래스명 */
  headerClassName?: string
  /** 고정 컬럼 */
  fixed?: 'left' | 'right' | boolean
  /** 숨김 여부 */
  hidden?: boolean
  /** 포맷터 함수 */
  formatter?: (row: any, column: TableColumn, cellValue: any, index: number) => string
  /** 커스텀 렌더 슬롯명 */
  slotName?: string
}

export interface TablePagination {
  /** 현재 페이지 */
  currentPage: number
  /** 페이지 크기 */
  pageSize: number
  /** 전체 데이터 수 */
  total: number
  /** 페이지 크기 옵션 */
  pageSizes?: number[]
  /** 레이아웃 */
  layout?: string
}

/* Props 정의 */
interface Props {
  /** 테이블 데이터 */
  data: any[]
  /** 컬럼 설정 */
  columns: TableColumn[]
  /** 로딩 상태 */
  loading?: boolean
  /** 높이 */
  height?: string | number
  /** 최대 높이 */
  maxHeight?: string | number
  /** 빈 텍스트 */
  emptyText?: string
  /** 체크박스 선택 */
  showSelection?: boolean
  /** 인덱스 번호 표시 */
  showIndex?: boolean
  /** 줄무늬 */
  stripe?: boolean
  /** 보더 */
  border?: boolean
  /** 크기 */
  size?: 'small' | 'medium' | 'large'
  /** 행 클래스명 함수 */
  rowClassName?: (params: { row: any; rowIndex: number }) => string
  /** 페이지네이션 설정 */
  pagination?: TablePagination | false
  /** 검색 가능 */
  searchable?: boolean
  /** 검색 플레이스홀더 */
  searchPlaceholder?: string
  /** 새로고침 버튼 */
  showRefresh?: boolean
  /** 내보내기 버튼 */
  showExport?: boolean
  /** 필터 버튼 */
  showFilter?: boolean
  /** 헤더 고정 */
  stickyHeader?: boolean
  /** 반응형 모드 */
  responsive?: boolean
  /** 모바일에서 카드형으로 표시 */
  mobileCardMode?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
  columns: () => [],
  loading: false,
  emptyText: '데이터가 없습니다',
  showSelection: false,
  showIndex: false,
  stripe: true,
  border: true,
  size: 'medium',
  searchable: true,
  searchPlaceholder: '검색어를 입력하세요',
  showRefresh: true,
  showExport: false,
  showFilter: false,
  stickyHeader: false,
  responsive: true,
  mobileCardMode: true
})

/* Emits 정의 */
interface Emits {
  'selection-change': [selection: any[]]
  'row-click': [row: any, column: TableColumn | null, event: Event]
  'row-dblclick': [row: any, column: TableColumn | null, event: Event]
  'sort-change': [params: { column: TableColumn | null; prop: string | null; order: string | null }]
  'filter-change': [filters: Record<string, any[]>]
  'page-change': [page: number]
  'page-size-change': [size: number]
  'refresh': []
  'export': [data: any[]]
  'search': [query: string]
}

const emit = defineEmits<Emits>()

/* 반응형 상태 */
const tableRef = ref<InstanceType<typeof ElTable>>()
const searchQuery = ref('')
const internalPagination = ref<TablePagination>({
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100],
  layout: 'total, sizes, prev, pager, next, jumper'
})

/* 계산된 속성 */
const tableClass = computed(() => {
  const classes = ['app-table']
  
  classes.push(`app-table--${props.size}`)
  
  if (props.responsive) classes.push('app-table--responsive')
  if (props.stickyHeader) classes.push('app-table--sticky-header')
  if (props.mobileCardMode) classes.push('app-table--mobile-cards')
  
  return classes
})

const visibleColumns = computed(() => {
  return props.columns.filter(col => !col.hidden)
})

const filteredData = computed(() => {
  if (!searchQuery.value.trim()) {
    return props.data
  }
  
  const query = searchQuery.value.toLowerCase()
  return props.data.filter(row => {
    return visibleColumns.value.some(column => {
      const value = row[column.key]
      if (value == null) return false
      return String(value).toLowerCase().includes(query)
    })
  })
})

const paginatedData = computed(() => {
  const data = filteredData.value
  
  if (!props.pagination) {
    return data
  }
  
  const pagination = props.pagination as TablePagination
  const start = (pagination.currentPage - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  
  return data.slice(start, end)
})

const tableHeight = computed(() => {
  if (props.height) return props.height
  if (props.maxHeight) return undefined
  return undefined
})

const tableMaxHeight = computed(() => {
  if (props.maxHeight) return props.maxHeight
  return undefined
})

const showToolbar = computed(() => {
  return props.searchable || props.showRefresh || props.showExport || props.showFilter
})

const currentPagination = computed(() => {
  if (!props.pagination) return null
  
  // 모바일에서 간단한 레이아웃 사용
  const isMobile = window.innerWidth <= 768
  const mobileLayout = 'prev, pager, next'
  const desktopLayout = 'total, sizes, prev, pager, next'
  
  return {
    ...internalPagination.value,
    ...props.pagination,
    total: filteredData.value.length,
    layout: props.pagination.layout || (isMobile ? mobileLayout : desktopLayout)
  }
})

/* 메서드 */
const clearSelection = () => {
  tableRef.value?.clearSelection()
}

const getSelectionRows = () => {
  return tableRef.value?.getSelectionRows() || []
}

const toggleRowSelection = (row: any, selected?: boolean) => {
  tableRef.value?.toggleRowSelection(row, selected)
}

const toggleAllSelection = () => {
  tableRef.value?.toggleAllSelection()
}

const setCurrentRow = (row: any) => {
  tableRef.value?.setCurrentRow(row)
}

const clearSort = () => {
  tableRef.value?.clearSort()
}

const clearFilter = (columnKey?: string) => {
  tableRef.value?.clearFilter(columnKey)
}

const doLayout = () => {
  tableRef.value?.doLayout()
}

/* 이벤트 핸들러 */
const handleSelectionChange = (selection: any[]) => {
  emit('selection-change', selection)
}

const handleRowClick = (row: any, column: TableColumn | null, event: Event) => {
  emit('row-click', row, column, event)
}

const handleRowDblClick = (row: any, column: TableColumn | null, event: Event) => {
  emit('row-dblclick', row, column, event)
}

const handleSortChange = (params: { column: TableColumn | null; prop: string | null; order: string | null }) => {
  emit('sort-change', params)
}

const handleFilterChange = (filters: Record<string, any[]>) => {
  emit('filter-change', filters)
}

const handleCurrentChange = (page: number) => {
  if (props.pagination) {
    internalPagination.value.currentPage = page
    emit('page-change', page)
  }
}

const handleSizeChange = (size: number) => {
  if (props.pagination) {
    internalPagination.value.pageSize = size
    internalPagination.value.currentPage = 1
    emit('page-size-change', size)
  }
}

const handleRefresh = () => {
  emit('refresh')
}

const handleExport = () => {
  emit('export', filteredData.value)
}

const handleSearch = () => {
  if (props.pagination) {
    internalPagination.value.currentPage = 1
  }
  emit('search', searchQuery.value)
}

/* 컬럼 타입별 렌더링 */
const getCellClass = (column: TableColumn, row: any, index: number) => {
  const classes = []
  
  if (column.className) {
    classes.push(typeof column.className === 'function' 
      ? column.className(row, column, row[column.key], index)
      : column.className
    )
  }
  
  if (column.type) {
    classes.push(`app-table__cell--${column.type}`)
  }
  
  return classes.join(' ')
}

const formatCellValue = (row: any, column: TableColumn, index: number) => {
  const value = row[column.key]
  
  if (column.formatter) {
    return column.formatter(row, column, value, index)
  }
  
  switch (column.type) {
    case 'date':
      return value ? new Date(value).toLocaleDateString() : ''
    case 'number':
      return typeof value === 'number' ? value.toLocaleString() : value
    default:
      return value
  }
}

/* 컴포넌트 노출 */
defineExpose({
  clearSelection,
  getSelectionRows,
  toggleRowSelection,
  toggleAllSelection,
  setCurrentRow,
  clearSort,
  clearFilter,
  doLayout
})

/* 감시자 */
watch(() => props.pagination, (newPagination) => {
  if (newPagination) {
    internalPagination.value = {
      ...internalPagination.value,
      ...newPagination
    }
  }
}, { deep: true, immediate: true })

watch(() => filteredData.value.length, (newLength) => {
  if (props.pagination) {
    internalPagination.value.total = newLength
  }
})
</script>

<template>
  <div :class="tableClass">
    <!-- 상단 도구모음 -->
    <div v-if="showToolbar" class="app-table__toolbar">
      <div class="app-table__toolbar-left">
        <!-- 검색 -->
        <ElInput
          v-if="searchable"
          v-model="searchQuery"
          :placeholder="searchPlaceholder"
          :prefix-icon="Search"
          clearable
          class="app-table__search"
          @input="handleSearch"
          @clear="handleSearch"
        />
      </div>
      
      <div class="app-table__toolbar-right">
        <!-- 필터 버튼 -->
        <ElTooltip v-if="showFilter" content="필터" placement="top">
          <AppButton variant="ghost" :icon="Filter" circle />
        </ElTooltip>
        
        <!-- 새로고침 버튼 -->
        <ElTooltip v-if="showRefresh" content="새로고침" placement="top">
          <AppButton 
            variant="ghost" 
            :icon="Refresh" 
            circle 
            @click="handleRefresh"
          />
        </ElTooltip>
        
        <!-- 내보내기 버튼 -->
        <ElTooltip v-if="showExport" content="내보내기" placement="top">
          <AppButton 
            variant="ghost" 
            :icon="Download" 
            circle 
            @click="handleExport"
          />
        </ElTooltip>
      </div>
    </div>

    <!-- 테이블 컨테이너 -->
    <div class="app-table__container">
      <AppLoading v-if="loading" overlay />
      
      <ElTable
        ref="tableRef"
        :data="paginatedData"
        :height="tableHeight"
        :max-height="tableMaxHeight"
        :stripe="stripe"
        :border="border"
        :size="size === 'medium' ? 'default' : size"
        :row-class-name="rowClassName"
        :empty-text="emptyText"
        class="app-table__table"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
        @row-dblclick="handleRowDblClick"
        @sort-change="handleSortChange"
        @filter-change="handleFilterChange"
      >
        <!-- 선택 컬럼 -->
        <ElTableColumn
          v-if="showSelection"
          type="selection"
          width="55"
          fixed="left"
          :selectable="() => true"
        />

        <!-- 인덱스 컬럼 -->
        <ElTableColumn
          v-if="showIndex"
          type="index"
          label="#"
          width="60"
          :fixed="showSelection ? undefined : 'left'"
          :index="(index) => ((currentPagination?.currentPage || 1) - 1) * (currentPagination?.pageSize || 10) + index + 1"
        />

        <!-- 동적 컬럼들 -->
        <ElTableColumn
          v-for="column in visibleColumns"
          :key="column.key"
          :prop="column.key"
          :label="column.label"
          :width="column.width"
          :min-width="column.minWidth"
          :sortable="column.sortable"
          :sort-orders="column.sortOrders"
          :class-name="typeof column.className === 'string' ? column.className : undefined"
          :header-class-name="column.headerClassName"
          :fixed="column.fixed"
          :show-overflow-tooltip="true"
        >
          <template v-if="column.slotName" #default="scope">
            <slot 
              :name="column.slotName" 
              :row="scope.row" 
              :column="column" 
              :value="scope.row[column.key]"
              :index="scope.$index"
            />
          </template>
          
          <template v-else #default="scope">
            <div :class="getCellClass(column, scope.row, scope.$index)">
              <!-- 태그 타입 -->
              <ElTag
                v-if="column.type === 'tag'"
                :type="scope.row[`${column.key}_type`] || 'primary'"
                size="small"
              >
                {{ formatCellValue(scope.row, column, scope.$index) }}
              </ElTag>
              
              <!-- 링크 타입 -->
              <a
                v-else-if="column.type === 'link'"
                :href="scope.row[`${column.key}_href`] || '#'"
                class="app-table__link"
                target="_blank"
              >
                {{ formatCellValue(scope.row, column, scope.$index) }}
              </a>
              
              <!-- 일반 텍스트 -->
              <span v-else>
                {{ formatCellValue(scope.row, column, scope.$index) }}
              </span>
            </div>
          </template>
        </ElTableColumn>

        <!-- 빈 상태 슬롯 -->
        <template #empty>
          <ElEmpty :description="emptyText" :image-size="80">
            <template #image>
              <div class="app-table__empty-icon">📊</div>
            </template>
          </ElEmpty>
        </template>
      </ElTable>
    </div>

    <!-- 페이지네이션 -->
    <div v-if="pagination && currentPagination" class="app-table__pagination">
      <ElPagination
        :current-page="currentPagination.currentPage"
        :page-size="currentPagination.pageSize"
        :page-sizes="currentPagination.pageSizes"
        :total="currentPagination.total"
        :layout="currentPagination.layout"
        background
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>

<style scoped>
/* 기본 테이블 스타일 */
.app-table {
  --table-border-color: var(--app-border-color);
  --table-header-bg: var(--app-border-color-extra-light);
  --table-row-hover-bg: var(--app-border-color-lighter);
  --table-stripe-bg: rgba(var(--app-text-color-rgb), 0.02);
  
  width: 100%;
  background: var(--app-bg-color);
  border-radius: var(--app-border-radius);
  overflow: hidden;
  border: 1px solid var(--table-border-color);
}

/* 크기 변형 */
.app-table--small {
  font-size: 0.75rem;
}

.app-table--medium {
  font-size: 0.875rem;
}

.app-table--large {
  font-size: 1rem;
}

/* 상단 도구모음 */
.app-table__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--app-spacing-md);
  background: var(--table-header-bg);
  border-bottom: 1px solid var(--table-border-color);
  gap: var(--app-spacing-md);
}

.app-table__toolbar-left {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-sm);
  flex: 1;
}

.app-table__toolbar-right {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-xs);
  flex-shrink: 0;
}

.app-table__search {
  max-width: 300px;
  width: 100%;
}

/* 테이블 컨테이너 */
.app-table__container {
  position: relative;
  overflow: auto;
}

/* 고정 헤더 */
.app-table--sticky-header .app-table__container {
  max-height: 70vh;
  overflow-y: auto;
}

.app-table--sticky-header :deep(.el-table__header-wrapper) {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--table-header-bg);
}

/* 테이블 스타일 커스터마이징 */
.app-table__table {
  width: 100%;
  
  :deep(.el-table__header) {
    background: var(--table-header-bg);
  }
  
  :deep(.el-table__header th) {
    background: var(--table-header-bg);
    color: var(--app-text-color);
    font-weight: 600;
    border-bottom: 1px solid var(--table-border-color);
  }
  
  :deep(.el-table__row) {
    background: var(--app-bg-color);
  }
  
  :deep(.el-table__row:hover > td) {
    background: var(--table-row-hover-bg) !important;
  }
  
  :deep(.el-table__row--striped > td) {
    background: var(--table-stripe-bg);
  }
  
  :deep(.el-table__row--striped:hover > td) {
    background: var(--table-row-hover-bg) !important;
  }
  
  :deep(.el-table td) {
    border-bottom: 1px solid var(--table-border-color);
    color: var(--app-text-color);
  }
  
  :deep(.el-table--border) {
    border: none;
  }
  
  :deep(.el-table--border td) {
    border-right: 1px solid var(--table-border-color);
  }
  
  :deep(.el-table--border th) {
    border-right: 1px solid var(--table-border-color);
  }
}

/* 셀 타입별 스타일 */
.app-table__cell--number {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.app-table__cell--date {
  font-variant-numeric: tabular-nums;
}

.app-table__link {
  color: var(--app-primary-color);
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
}

/* 빈 상태 */
.app-table__empty-icon {
  font-size: 3rem;
  line-height: 1;
}

/* 페이지네이션 */
.app-table__pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--app-spacing-md);
  background: var(--table-header-bg);
  border-top: 1px solid var(--table-border-color);
  min-height: 60px;
  
  :deep(.el-pagination) {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: nowrap;
    white-space: nowrap;
  }
  
  :deep(.el-pagination .el-pagination__sizes) {
    margin-right: var(--app-spacing-sm);
  }
  
  :deep(.el-pagination .el-pagination__total) {
    margin-right: var(--app-spacing-sm);
  }
  
  :deep(.el-pager) {
    display: flex;
    align-items: center;
  }
}

/* 반응형 디자인 */
@media (max-width: 768px) {
  .app-table__toolbar {
    flex-direction: column;
    gap: var(--app-spacing-sm);
  }
  
  .app-table__toolbar-left,
  .app-table__toolbar-right {
    width: 100%;
    justify-content: center;
  }
  
  .app-table__search {
    max-width: 100%;
  }
  
  .app-table--responsive .app-table__container {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .app-table--responsive .app-table__table {
    min-width: 600px;
  }
  
  .app-table__pagination {
    padding: var(--app-spacing-sm);
    justify-content: center;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .app-table__pagination :deep(.el-pagination) {
    font-size: 0.875rem;
    justify-content: center;
    min-width: fit-content;
  }
  
  .app-table__pagination :deep(.el-pager li) {
    min-width: 36px;
    height: 36px;
    line-height: 34px;
  }
  
  .app-table__pagination :deep(.el-pagination__jump) {
    display: none;
  }
}

@media (max-width: 480px) {
  .app-table__pagination {
    padding: var(--app-spacing-xs) var(--app-spacing-sm);
    justify-content: center;
    display: flex;
    width: 100%;
  }
  
  .app-table__pagination :deep(.el-pagination) {
    font-size: 0.75rem;
    justify-content: center;
    display: flex;
    align-items: center;
    width: 100%;
  }
  
  .app-table__pagination :deep(.el-pager) {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
  }
  
  .app-table__pagination :deep(.el-pager li) {
    min-width: 32px;
    height: 32px;
    line-height: 30px;
    margin: 0 2px;
  }
  
  .app-table__pagination :deep(.btn-prev),
  .app-table__pagination :deep(.btn-next) {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }
  
  .app-table__pagination :deep(.el-pagination__sizes),
  .app-table__pagination :deep(.el-pagination__total),
  .app-table__pagination :deep(.el-pagination__jump) {
    display: none;
  }
}

/* 모바일 카드 모드 */
@media (max-width: 480px) {
  .app-table--mobile-cards .app-table__table {
    display: none;
  }
  
  .app-table--mobile-cards .app-table__container::after {
    content: '';
    display: block;
    padding: var(--app-spacing-sm);
    text-align: center;
    color: var(--app-text-color-secondary);
    font-size: 0.875rem;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-table {
  --table-header-bg: rgba(var(--app-surface-color-rgb), 0.8);
  --table-row-hover-bg: rgba(var(--app-text-color-rgb), 0.05);
  --table-stripe-bg: rgba(var(--app-text-color-rgb), 0.02);
}

/* 고대비 모드 지원 */
@media (prefers-contrast: high) {
  .app-table {
    border-width: 2px;
  }
  
  .app-table__table :deep(.el-table td),
  .app-table__table :deep(.el-table th) {
    border-width: 1px;
  }
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-table__table :deep(.el-table__row) {
    transition: none;
  }
}
</style>
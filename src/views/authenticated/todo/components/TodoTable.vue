<script setup lang="ts" generic="TData">
import { ref, computed } from 'vue'
import { useStorage } from '@vueuse/core'
import {
  type ColumnDef,
  type SortingState,
  type VisibilityState,
  FlexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from '@tanstack/vue-table'
import { cn } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X } from '@lucide/vue'
import Pagination from '@/components/ui/custom/data-table/Pagination.vue'
import ViewOptions from '@/components/ui/custom/data-table/ViewOptions.vue'
import type { TodoPriority, TodoStatus } from '@/types/todo.types'

// ─── Props & Emits ────────────────────────────────────────────────────────────

interface Props {
  data: TData[]
  columns: ColumnDef<TData>[]
  isLoading?: boolean
  totalCount?: number
  pageSize?: number
  page?: number
  searchQuery?: string
  filterStatus?: TodoStatus | ''
  filterPriority?: TodoPriority | ''
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
  totalCount: 0,
  pageSize: 10,
  page: 1,
  searchQuery: '',
  filterStatus: '',
  filterPriority: '',
})

const emit = defineEmits<{
  'update:page': [page: number]
  'update:page-size': [pageSize: number]
  'update:search-query': [value: string]
  'update:filter-status': [value: TodoStatus | '']
  'update:filter-priority': [value: TodoPriority | '']
  edit: [row: TData]
  delete: [row: TData]
}>()

const localSearchQuery = computed({
  get: () => props.searchQuery,
  set: (val) => emit('update:search-query', val),
})

// reka-ui SelectItem forbids empty-string values; use 'all' as the sentinel.
const SELECT_ALL = 'all' as const

const localFilterStatus = computed({
  get: () => props.filterStatus || SELECT_ALL,
  set: (val: string) => emit('update:filter-status', (val === SELECT_ALL ? '' : val) as TodoStatus | ''),
})

const localFilterPriority = computed({
  get: () => props.filterPriority || SELECT_ALL,
  set: (val: string) => emit('update:filter-priority', (val === SELECT_ALL ? '' : val) as TodoPriority | ''),
})

const hasFilters = computed(
  () =>
    !!localSearchQuery.value ||
    !!props.filterStatus ||
    !!props.filterPriority,
)

function clearFilters() {
  localSearchQuery.value = ''
  localFilterStatus.value = SELECT_ALL
  localFilterPriority.value = SELECT_ALL
}

// ─── UI-only table state ──────────────────────────────────────────────────────

const sorting = ref<SortingState>([])
const columnVisibility = useStorage<VisibilityState>('todo-table-column-visibility', {})

// ─── Derived: server-side page count ─────────────────────────────────────────

const pageCount = computed(() =>
  props.pageSize > 0 ? Math.ceil(props.totalCount / props.pageSize) : 0,
)

// ─── Table instance ───────────────────────────────────────────────────────────

const table = useVueTable({
  get data() {
    return props.data
  },
  get columns() {
    return props.columns
  },
  state: {
    get sorting() {
      return sorting.value
    },
    get columnVisibility() {
      return columnVisibility.value
    },
    get pagination() {
      return { pageIndex: props.page - 1, pageSize: props.pageSize }
    },
  },
  manualPagination: true,
  get pageCount() {
    return pageCount.value
  },
  onPaginationChange(updater) {
    const current = { pageIndex: props.page - 1, pageSize: props.pageSize }
    const next = typeof updater === 'function' ? updater(current) : updater
    if (next.pageIndex !== current.pageIndex) emit('update:page', next.pageIndex + 1)
    if (next.pageSize !== current.pageSize) emit('update:page-size', next.pageSize)
  },
  onSortingChange(updater) {
    sorting.value = typeof updater === 'function' ? updater(sorting.value) : updater
  },
  onColumnVisibilityChange(updater) {
    columnVisibility.value =
      typeof updater === 'function' ? updater(columnVisibility.value) : updater
  },
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  meta: {
    onEdit: (row: TData) => emit('edit', row),
    onDelete: (row: TData) => emit('delete', row),
  },
})
</script>

<template>
  <div :class="cn('max-sm:has-[div[role=\'toolbar\']]:mb-16', 'flex flex-1 flex-col gap-4')">
    <!-- Filters toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2 flex-1">
        <!-- Search -->
        <div class="relative">
          <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            v-model="localSearchQuery"
            placeholder="Search todos..."
            class="h-8 pl-8 w-52"
          />
        </div>

        <!-- Status filter -->
        <Select v-model="localFilterStatus">
          <SelectTrigger class="h-8 w-36">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>

        <!-- Priority filter -->
        <Select v-model="localFilterPriority">
          <SelectTrigger class="h-8 w-36">
            <SelectValue placeholder="All priorities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>

        <!-- Clear filters -->
        <Button
          v-if="hasFilters"
          variant="ghost"
          class="h-8 px-2 lg:px-3"
          @click="clearFilters"
        >
          Reset
          <X class="ml-1 h-4 w-4" />
        </Button>
      </div>

      <ViewOptions :table="table" />
    </div>

    <!-- Data table -->
    <div class="overflow-hidden rounded-md border">
      <Table class="min-w-xl">
        <TableHeader>
          <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <TableHead
              v-for="header in headerGroup.headers"
              :key="header.id"
              :class="
                cn(
                  (header.column.columnDef.meta as any)?.className,
                  (header.column.columnDef.meta as any)?.thClassName,
                )
              "
            >
              <FlexRender
                v-if="!header.isPlaceholder"
                :render="header.column.columnDef.header"
                :props="header.getContext()"
              />
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <!-- Loading skeleton -->
          <template v-if="isLoading">
            <TableRow v-for="i in pageSize" :key="i">
              <TableCell
                v-for="col in columns"
                :key="(col as any).id ?? (col as any).accessorKey"
                class="h-12"
              >
                <div class="h-4 w-full animate-pulse rounded bg-muted" />
              </TableCell>
            </TableRow>
          </template>

          <!-- Data rows -->
          <template v-else-if="table.getRowModel().rows.length">
            <TableRow
              v-for="row in table.getRowModel().rows"
              :key="row.id"
              :data-state="row.getIsSelected() ? 'selected' : undefined"
            >
              <TableCell
                v-for="cell in row.getVisibleCells()"
                :key="cell.id"
                :class="
                  cn((cell.column.columnDef.meta as any)?.className, (cell.column.columnDef.meta as any)?.tdClassName)
                "
              >
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>

          <!-- Empty state -->
          <TableRow v-else>
            <TableCell :colspan="columns.length" class="h-24 text-center text-muted-foreground">
              No todos found.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Pagination -->
    <Pagination :table="table" class="mt-auto" />
  </div>
</template>

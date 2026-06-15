import { h } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import type { Todo } from '@/types/todo.types'
import ColumnHeader from '@/components/ui/custom/data-table/ColumnHeader.vue'
import { formatDate } from '@/helpers/date.helper'
import DataTableRowActions from './DataTableRowActions.vue'

// ─── Priority badge ───────────────────────────────────────────────────────────

const priorityClasses: Record<string, string> = {
  low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}

const priorityLabels: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

// ─── Status badge ─────────────────────────────────────────────────────────────

const statusClasses: Record<string, string> = {
  pending:
    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  in_progress:
    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  completed:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
}

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
}

// ─── Column definitions ───────────────────────────────────────────────────────

export const todoColumns: ColumnDef<Todo>[] = [
  {
    accessorKey: 'title',
    header: ({ column }) => h(ColumnHeader, { column, title: 'Title' }),
    meta: { className: 'w-full' },
    cell: ({ row }) =>
      h('div', { class: 'font-semibold' }, row.getValue('title') as string),
  },
  {
    accessorKey: 'priority',
    header: ({ column }) => h(ColumnHeader, { column, title: 'Priority' }),
    meta: { className: 'w-[110px]' },
    cell: ({ row }) => {
      const val = row.getValue('priority') as string
      return h(
        'span',
        {
          class: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priorityClasses[val] ?? ''}`,
        },
        priorityLabels[val] ?? val,
      )
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => h(ColumnHeader, { column, title: 'Status' }),
    meta: { className: 'w-[130px]' },
    cell: ({ row }) => {
      const val = row.getValue('status') as string
      return h(
        'span',
        {
          class: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusClasses[val] ?? ''}`,
        },
        statusLabels[val] ?? val,
      )
    },
  },
  {
    accessorKey: 'due_date',
    header: ({ column }) => h(ColumnHeader, { column, title: 'Due Date' }),
    meta: { className: 'w-[130px]' },
    cell: ({ row }) => h('div', {}, formatDate(row.getValue('due_date'))),
  },
  {
    accessorKey: 'created_at',
    header: ({ column }) => h(ColumnHeader, { column, title: 'Created At' }),
    meta: { className: 'w-[140px]' },
    cell: ({ row }) => formatDate(row.getValue('created_at')),
  },
  {
    id: 'actions',
    meta: { className: 'w-[50px]' },
    cell: ({ row, table }) =>
      h(DataTableRowActions, {
        row,
        onEdit: (data: Todo) => (table.options.meta as any)?.onEdit?.(data),
        onDelete: (data: Todo) => (table.options.meta as any)?.onDelete?.(data),
      }),
  },
]

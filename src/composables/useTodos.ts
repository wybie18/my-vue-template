import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import type { Todo, TodoPriority, TodoStatus } from '@/types/todo.types'
import { todayString } from '@/helpers/date.helper'

function generateId(): string {
  return Math.random().toString(36).slice(2, 11) + Date.now().toString(36)
}

const sampleTodos: Todo[] = [
  {
    todo_id: generateId(),
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment.',
    priority: 'high',
    status: 'in_progress',
    due_date: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    todo_id: generateId(),
    title: 'Write unit tests',
    description: 'Increase test coverage to at least 80%.',
    priority: 'medium',
    status: 'pending',
    due_date: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    todo_id: generateId(),
    title: 'Update README',
    description: 'Document installation steps and usage examples.',
    priority: 'low',
    status: 'completed',
    due_date: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    todo_id: generateId(),
    title: 'Design system audit',
    description: 'Review component library for consistency and accessibility.',
    priority: 'medium',
    status: 'pending',
    due_date: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    todo_id: generateId(),
    title: 'Performance profiling',
    description: 'Identify bottlenecks in the rendering pipeline.',
    priority: 'high',
    status: 'pending',
    due_date: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

// Shared reactive state (module-level singleton)
const _todos = ref<Todo[]>(sampleTodos)

export function useTodos() {
  const isLoading = ref(false)
  const searchQuery = ref('')
  const filterStatus = ref<TodoStatus | ''>('')
  const filterPriority = ref<TodoPriority | ''>('')
  const page = ref(1)
  const pageSize = ref(10)

  const filteredTodos = computed(() => {
    let list = _todos.value
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase()
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      )
    }
    if (filterStatus.value) {
      list = list.filter((t) => t.status === filterStatus.value)
    }
    if (filterPriority.value) {
      list = list.filter((t) => t.priority === filterPriority.value)
    }
    return list
  })

  const totalCount = computed(() => filteredTodos.value.length)

  const todos = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredTodos.value.slice(start, start + pageSize.value)
  })

  async function addTodo(data: {
    title: string
    description: string
    priority: TodoPriority
    status: TodoStatus
    due_date: string | null
  }) {
    isLoading.value = true
    await new Promise((r) => setTimeout(r, 300))
    const now = new Date().toISOString()
    const newTodo: Todo = {
      todo_id: generateId(),
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      due_date: data.due_date,
      created_at: now,
      updated_at: now,
    }
    _todos.value.unshift(newTodo)
    isLoading.value = false
    toast.success('Todo created successfully.')
  }

  async function editTodo(
    id: string,
    data: {
      title: string
      description: string
      priority: TodoPriority
      status: TodoStatus
      due_date: string | null
    },
  ) {
    isLoading.value = true
    await new Promise((r) => setTimeout(r, 300))
    const idx = _todos.value.findIndex((t) => t.todo_id === id)
    if (idx !== -1) {
      const existing = _todos.value[idx]
      if (existing) {
        _todos.value[idx] = {
          todo_id: existing.todo_id,
          title: data.title,
          description: data.description,
          priority: data.priority,
          status: data.status,
          due_date: data.due_date,
          created_at: existing.created_at,
          updated_at: new Date().toISOString(),
        }
      }
    }
    isLoading.value = false
    toast.success('Todo updated successfully.')
  }

  async function removeTodo(id: string) {
    isLoading.value = true
    await new Promise((r) => setTimeout(r, 300))
    _todos.value = _todos.value.filter((t) => t.todo_id !== id)
    isLoading.value = false
    toast.success('Todo deleted successfully.')
  }

  return {
    todos,
    totalCount,
    isLoading,
    searchQuery,
    filterStatus,
    filterPriority,
    page,
    pageSize,
    addTodo,
    editTodo,
    removeTodo,
  }
}

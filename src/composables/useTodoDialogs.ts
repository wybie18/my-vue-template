import { ref } from 'vue'
import type { Todo } from '@/types/todo.types'

export function useTodoDialogs() {
  const formOpen = ref(false)
  const selectedTodo = ref<Todo | null>(null)

  const deleteOpen = ref(false)
  const todoToDelete = ref<Todo | null>(null)

  function openCreate() {
    selectedTodo.value = null
    formOpen.value = true
  }

  function openEdit(todo: Todo) {
    selectedTodo.value = todo
    formOpen.value = true
  }

  function openDelete(todo: Todo) {
    todoToDelete.value = todo
    deleteOpen.value = true
  }

  return {
    formOpen,
    selectedTodo,
    openCreate,
    openEdit,
    deleteOpen,
    todoToDelete,
    openDelete,
  }
}

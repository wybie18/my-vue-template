<script setup lang="ts">
import Main from '@/components/layouts/Main.vue'
import Header from '@/components/ui/custom/Header.vue'
import ThemeSwitcher from '@/components/ui/custom/ThemeSwitcher.vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { RouterLink } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Plus } from '@lucide/vue'

import { useTodos } from '@/composables/useTodos'
import { useTodoDialogs } from '@/composables/useTodoDialogs'
import type { Todo, TodoPriority, TodoStatus } from '@/types/todo.types'
import { todoColumns } from './components/TodoColumns'
import TodoDeleteDialog from './components/TodoDeleteDialog.vue'
import TodoMutateDrawer from './components/TodoMutateDrawer.vue'
import TodoTable from './components/TodoTable.vue'

const {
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
} = useTodos()

const {
  formOpen,
  selectedTodo,
  openCreate,
  openEdit,
  deleteOpen,
  todoToDelete,
  openDelete,
} = useTodoDialogs()

async function handleSubmit(data: {
  title: string
  description: string
  priority: TodoPriority
  status: TodoStatus
  due_date: string | null
}) {
  if (selectedTodo.value) {
    await editTodo(selectedTodo.value.todo_id, data)
  } else {
    await addTodo(data)
  }
}

async function handleDelete(todo: Todo) {
  await removeTodo(todo.todo_id)
}
</script>

<template>
  <Header :fixed="true">
    <div class="ml-auto flex items-center gap-2">
      <ThemeSwitcher />
    </div>
  </Header>

  <Main class="flex flex-1 flex-col gap-4 sm:gap-6">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink as-child>
            <RouterLink to="/dashboard">Dashboard</RouterLink>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Todos</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Todos</h2>
        <p class="text-muted-foreground">Manage your todo items here.</p>
      </div>
      <Button class="space-x-1" @click="openCreate">
        <span>Create</span>
        <Plus :size="18" />
      </Button>
    </div>

    <TodoTable
      :columns="todoColumns"
      :data="todos"
      :is-loading="isLoading"
      :total-count="totalCount"
      v-model:page-size="pageSize"
      v-model:page="page"
      v-model:search-query="searchQuery"
      v-model:filter-status="filterStatus"
      v-model:filter-priority="filterPriority"
      @edit="openEdit"
      @delete="openDelete"
    />
  </Main>

  <TodoMutateDrawer
    v-model:open="formOpen"
    :row="selectedTodo"
    @submit="handleSubmit"
  />
  <TodoDeleteDialog
    v-model:open="deleteOpen"
    :row="todoToDelete"
    @confirm="handleDelete"
  />
</template>

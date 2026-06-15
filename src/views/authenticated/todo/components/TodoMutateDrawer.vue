<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Todo, TodoPriority, TodoStatus } from '@/types/todo.types'
import { validateTodoForm, type TodoFormErrors } from '@/validators/todo.validators'
import { todayString } from '@/helpers/date.helper'

interface FormData {
  title: string
  description: string
  priority: TodoPriority | ''
  status: TodoStatus | ''
  due_date: string
}

const props = defineProps<{
  open: boolean
  row: Todo | null
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [
    data: {
      title: string
      description: string
      priority: TodoPriority
      status: TodoStatus
      due_date: string | null
    },
  ]
}>()

const defaultForm = (): FormData => ({
  title: '',
  description: '',
  priority: 'medium',
  status: 'pending',
  due_date: todayString(),
})

const form = ref<FormData>(defaultForm())
const errors = ref<TodoFormErrors>({
  title: '',
  description: '',
  priority: '',
  status: '',
  due_date: '',
})
const isEdit = ref(false)

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      if (props.row) {
        isEdit.value = true
        form.value = {
          title: props.row.title,
          description: props.row.description,
          priority: props.row.priority,
          status: props.row.status,
          due_date: props.row.due_date ?? todayString(),
        }
      } else {
        isEdit.value = false
        form.value = defaultForm()
      }
      errors.value = { title: '', description: '', priority: '', status: '', due_date: '' }
    }
  },
)

function handleSubmit() {
  const validation = validateTodoForm(
    form.value.title,
    form.value.description,
    form.value.priority as string,
    form.value.status as string,
  )
  if (!validation.valid) {
    errors.value = validation.errors
    return
  }

  emit('submit', {
    title: form.value.title.trim(),
    description: form.value.description.trim(),
    priority: form.value.priority as TodoPriority,
    status: form.value.status as TodoStatus,
    due_date: form.value.due_date || null,
  })
  emit('update:open', false)
}
</script>

<template>
  <Sheet
    :open="open"
    @update:open="(val) => emit('update:open', val)"
  >
    <SheetContent class="flex flex-col">
      <SheetHeader>
        <SheetTitle>{{ isEdit ? 'Edit Todo' : 'Add Todo' }}</SheetTitle>
        <SheetDescription>
          {{
            isEdit
              ? 'Update the details of this todo item.'
              : 'Fill in the details to create a new todo.'
          }}
        </SheetDescription>
      </SheetHeader>

      <div class="flex-1 overflow-y-auto px-4 py-2">
        <div class="grid gap-5 py-4">
          <!-- Title -->
          <div class="grid gap-2">
            <Label for="todo-title">Title <span class="text-destructive">*</span></Label>
            <Input
              id="todo-title"
              v-model="form.title"
              placeholder="e.g. Fix login bug"
              :class="errors.title ? 'border-destructive' : ''"
            />
            <span v-if="errors.title" class="text-sm text-destructive">{{ errors.title }}</span>
          </div>

          <!-- Description -->
          <div class="grid gap-2">
            <Label for="todo-description">Description</Label>
            <textarea
              id="todo-description"
              v-model="form.description"
              rows="3"
              placeholder="Optional details..."
              class="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring/50 flex w-full rounded-md border px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50"
              :class="errors.description ? 'border-destructive' : ''"
            />
            <span v-if="errors.description" class="text-sm text-destructive">{{ errors.description }}</span>
          </div>

          <!-- Priority -->
          <div class="grid gap-2">
            <Label for="todo-priority">Priority <span class="text-destructive">*</span></Label>
            <Select v-model="form.priority">
              <SelectTrigger id="todo-priority" :class="errors.priority ? 'border-destructive' : ''">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <span v-if="errors.priority" class="text-sm text-destructive">{{ errors.priority }}</span>
          </div>

          <!-- Status -->
          <div class="grid gap-2">
            <Label for="todo-status">Status <span class="text-destructive">*</span></Label>
            <Select v-model="form.status">
              <SelectTrigger id="todo-status" :class="errors.status ? 'border-destructive' : ''">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <span v-if="errors.status" class="text-sm text-destructive">{{ errors.status }}</span>
          </div>

          <!-- Due Date -->
          <div class="grid gap-2">
            <Label for="todo-due-date">Due Date</Label>
            <Input
              id="todo-due-date"
              type="date"
              v-model="form.due_date"
            />
          </div>
        </div>
      </div>

      <SheetFooter class="gap-2">
        <SheetClose as-child>
          <Button variant="outline" @click="emit('update:open', false)">Cancel</Button>
        </SheetClose>
        <Button @click="handleSubmit">Save changes</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

export interface TodoFormErrors {
  title: string
  description: string
  priority: string
  status: string
  due_date: string
}

export interface TodoFormValidationResult {
  valid: boolean
  errors: TodoFormErrors
}

export function validateTodoForm(
  title: string,
  description: string,
  priority: string,
  status: string,
): TodoFormValidationResult {
  const errors: TodoFormErrors = {
    title: '',
    description: '',
    priority: '',
    status: '',
    due_date: '',
  }

  if (!title || !title.trim()) {
    errors.title = 'Title is required.'
  } else if (title.trim().length > 100) {
    errors.title = 'Title must be 100 characters or fewer.'
  }

  if (description && description.length > 500) {
    errors.description = 'Description must be 500 characters or fewer.'
  }

  const validPriorities = ['low', 'medium', 'high']
  if (!priority || !validPriorities.includes(priority)) {
    errors.priority = 'Priority is required.'
  }

  const validStatuses = ['pending', 'in_progress', 'completed']
  if (!status || !validStatuses.includes(status)) {
    errors.status = 'Status is required.'
  }

  const valid = Object.values(errors).every((e) => !e)
  return { valid, errors }
}

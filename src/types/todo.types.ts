export type TodoPriority = 'low' | 'medium' | 'high'
export type TodoStatus = 'pending' | 'in_progress' | 'completed'

export interface Todo {
  todo_id: string
  title: string
  description: string
  priority: TodoPriority
  status: TodoStatus
  due_date: string | null
  created_at: string
  updated_at: string
}

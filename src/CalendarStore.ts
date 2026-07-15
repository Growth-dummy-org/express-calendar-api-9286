// Node/Express + TypeScript calendar API (build variant 1)

export interface Calendar {
  id: number
  name: string
  priority?: string
}

const items: Calendar[] = []
let seq = 0

export function all(): Calendar[] {
  return items
}

export function add(name: string): Calendar {
  const item: Calendar = { id: ++seq, name }
  items.push(item)
  return item
}

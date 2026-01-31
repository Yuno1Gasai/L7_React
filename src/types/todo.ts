export interface Todo {
  id: number;
  title: string;
  description: string;
  deadline: string;
  priority: 'низкий' | 'средний' | 'высокий';
  status: 'Активная задача' | 'Задача выполнена' | 'Задача отменена';
  createdAt: string;
}

export type FilterType = 'all' | 'active' | 'completed';
export type PriorityType = Todo['priority'];
export type StatusType = Todo['status'];
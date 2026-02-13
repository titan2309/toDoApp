import { Component, signal, effect } from '@angular/core';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

@Component({
  selector: 'app-tasks',
  imports: [],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  tasks = signal<Task[]>(this.loadTasks());
  title = signal<string>('');

  private loadTasks(): Task[] {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  }

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
    });
  }

  addTask() {
    const trimmed = this.title().trim();
    if (!trimmed) return;

    this.tasks.update((items: Task[]) => [
      ...items,
      {
        id: Date.now(),
        title: trimmed,
        isCompleted: false,
      },
    ]);

    this.title.set('');
    console.log('Task added successfully');
  }

  deleteTask(id: number) {
    this.tasks.update((items) => items.filter((task) => task.id !== id));
  }

  toggleStatus(id: number) {
    this.tasks.update((items) =>
      items.map((task) => (task.id === id ? { ...task, isCompleted: !task.isCompleted } : task)),
    );
  }
}

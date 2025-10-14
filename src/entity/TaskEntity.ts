// src/modules/task/domain/TaskEntity.ts
export default class TaskEntity {
  id?: number;
  title: string;
  description: string;
  completed: boolean;

  constructor({
    id,
    title,
    description,
    completed = false,
  }: {
    id?: number;
    title: string;
    description: string;
    completed?: boolean;
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
  }
}

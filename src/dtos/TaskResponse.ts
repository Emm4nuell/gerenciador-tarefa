export default class TaskResponse {
  id?: number;
  title: string;
  description: string;
  completed: boolean;

  constructor({
    id,
    title,
    description,
    completed,
  }: {
    id?: number;
    title: string;
    description: string;
    completed: boolean;
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
  }

  static fromEntity(entity: {
    id?: number;
    title: string;
    description: string;
    completed: boolean;
  }): TaskResponse {
    return new TaskResponse({
      id: entity.id,
      title: entity.title,
      description: entity.description,
      completed: entity.completed,
    });
  }
}

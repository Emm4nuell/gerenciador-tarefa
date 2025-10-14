import TaskEntity from "../entity/TaskEntity.js";
import TaskRepository from "../repository/TaskRepository.js";

export default class TaskService {
  private readonly repository = new TaskRepository();

  async create(task: TaskEntity): Promise<TaskEntity> {
    return await this.repository.create(task);
  }

  async findAll(): Promise<TaskEntity[]> {
    return await this.repository.findAll();
  }
  async findById(id: number): Promise<TaskEntity | null> {
    return await this.repository.findById(id);
  }
  async update(id: number, task: TaskEntity): Promise<TaskEntity | null> {
    return await this.repository.update(id, task);
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}

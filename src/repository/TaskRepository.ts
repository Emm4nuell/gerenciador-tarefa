import prisma from "../database/PrismaClilent.js";
import TaskEntity from "../entity/TaskEntity.js";

export default class TaskRepository {
  async create(task: TaskEntity): Promise<TaskEntity> {
    const created = await prisma.task.create({
      data: {
        titulo: task.title,
        descricao: task.description,
        concluida: task.completed,
      },
    });
    return new TaskEntity(created);
  }

  async findAll(): Promise<TaskEntity[]> {
    const tasks = await prisma.task.findMany();
    return tasks.map((t: any) => new TaskEntity(t));
  }

  async findById(id: number): Promise<TaskEntity | null> {
    const task = await prisma.task.findUnique({ where: { id } });
    return task ? new TaskEntity(task) : null;
  }

  async update(id: number, task: TaskEntity): Promise<TaskEntity | null> {
    const updated = await prisma.task.update({
      where: { id },
      data: {
        titulo: task.title,
        descricao: task.description,
        concluida: task.completed,
      },
    });
    return updated ? new TaskEntity(updated) : null;
  }

  async delete(id: number): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }
}

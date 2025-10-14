import { Request, Response } from "express";
import TaskService from "../service/TaskService.js";
import TaskRequest from "../dtos/TaskRequest.js";
import TaskResponse from "../dtos/TaskResponse.js";

const taskService = new TaskService();

export default class TaskController {
  async create(req: Request, res: Response) {
    try {
      const taskRequest = TaskRequest.fromRequest(req);
      const taskEntity = taskRequest.toEntity();
      const created = await taskService.create(taskEntity);
      return res.status(201).json(TaskResponse.fromEntity(created));
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  async list(req: Request, res: Response) {
    const tasks = await taskService.findAll();
    return res.json(tasks.map(TaskResponse.fromEntity));
  }

  async findById(req: Request, res: Response) {
    const { id } = req.params;
    const task = await taskService.findById(Number(id));
    if (!task)
      return res.status(404).json({ message: "Tarefa não encontrada" });
    return res.json(TaskResponse.fromEntity(task));
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const taskRequest = TaskRequest.fromRequest(req);
      const taskEntity = taskRequest.toEntity();

      const updated = await taskService.update(Number(id), taskEntity);
      if (!updated)
        return res.status(404).json({ message: "Tarefa não encontrada" });

      return res.json(TaskResponse.fromEntity(updated));
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await taskService.delete(Number(id));
    return res.status(204).send();
  }
}

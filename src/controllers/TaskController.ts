import { Request, Response } from "express";
import TaskService from "../service/TaskService.js";

export default class TaskController {
  private readonly taskService = new TaskService();
  async createTask(req: Request, res: Response) {}
  async findAll(req: Request, res: Response) {}
  async findById(req: Request, res: Response) {}
  async delete(req: Request, res: Response) {}
  async update(req: Request, res: Response) {}
}

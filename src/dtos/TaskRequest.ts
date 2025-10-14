import { Request } from "express";
import z from "zod";

export default class TaskRequest {
  title: string;
  description: string;
  completed: boolean;

  constructor({
    title,
    description,
    completed,
  }: {
    title: string;
    description: string;
    completed: boolean;
  }) {
    this.title = title;
    this.description = description;
    this.completed = completed;
  }

  static fromRequest(req: Request): TaskRequest {
    const validation = z.object({
      title: z.string().nonempty("Campo título é obrigatório."),
      description: z.string().nonempty("Campo descrição é obrigatório."),
      completed: z.boolean().default(true),
    });
    const request = validation.parse(req.body);
    return new TaskRequest({
      title: request.title,
      description: request.description,
      completed: request.completed,
    });
  }

  toEntity() {
    return {
      title: this.title,
      description: this.description,
      completed: this.completed,
    };
  }
}

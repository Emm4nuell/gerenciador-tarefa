import type { Express } from "express";
import TarefaController from "../controllers/TaskController.js";

export default (app: Express) => {
  const tarefaController = new TarefaController();

  app.post("/tasks", (req, res) => tarefaController.createTask(req, res));
  app.get("/tasks", (req, res) => tarefaController.findAll(req, res));
  app.get("/tasks/:id", (req, res) => tarefaController.findById(req, res));
  app.put("/tasks/:id", (req, res) => tarefaController.update(req, res));
  app.delete("/tasks/:id", (req, res) => tarefaController.delete(req, res));
};

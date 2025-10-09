import { Request } from "express";
import z from "zod";

export default class TarefaRequest {
  titulo: string;
  descricao: string;
  concluida: boolean;

  constructor({
    titulo,
    descricao,
    concluida,
  }: {
    titulo: string;
    descricao: string;
    concluida: boolean;
  }) {
    this.titulo = titulo;
    this.descricao = descricao;
    this.concluida = concluida;
  }

  static fromRequest(req: Request): TarefaRequest {
    const validation = z.object({
      titulo: z.string().nonempty("Campo título é obrigatório."),
      descricao: z.string().nonempty("Campo descrição é obrigatório."),
      concluida: z.boolean().default(true),
    });
    const request = validation.parse(req.body);
    return new TarefaRequest({
      titulo: request.titulo,
      descricao: request.descricao,
      concluida: request.concluida,
    });
  }
}

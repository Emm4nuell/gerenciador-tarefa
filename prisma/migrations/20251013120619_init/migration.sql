-- CreateTable
CREATE TABLE "tb_task" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "tb_task_pkey" PRIMARY KEY ("id")
);

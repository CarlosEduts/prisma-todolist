import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const tasks = await prisma.task.findMany();
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title } = body;

    await prisma.task.create({
      data: {
        title,
        completed: false,
        deleted: false,
      },
    });

    // Requisita novamente todas as tarefas
    const tasks = await prisma.task.findMany();

    return NextResponse.json(
      { message: "Tarefa criada com sucesso", tasks },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao criar a tarefa" },
      { status: 500 }
    );
  }
}

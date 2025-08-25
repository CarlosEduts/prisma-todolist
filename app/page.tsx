"use client";

import Task from "@/components/Task";
import { Info, Plus } from "lucide-react";
import React, { useEffect, useState } from "react";

interface ITask {
  title: string;
  completed?: boolean;
  deleted?: boolean;
  id: number;
}

export default function Home() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [newTask, setNewTask] = useState<string>("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then(setTasks);
  }, []);

  // Função para criar nova tarefa
  const createNewTask = async () => {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });

    const data = await res.json();
    setTasks(data.tasks);
    setNewTask("")
  };

  // Função para modificar o status da tarefa (completed, deleted)
  const modifyTask = async (
    id: ITask["id"],
    completed: ITask["completed"],
    deleted: ITask["deleted"]
  ) => {
    const res = await fetch("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completed, deleted }),
    });

    const data = await res.json();
    setTasks(data.tasks);
  };

  return (
    <div className="w-full px-4 py-36 min-h-dvh flex justify-center">
      <div className="w-full max-w-2xl flex flex-col gap-5">
        <h1 className="font-bold font-mono text-2xl">Minha Lista de Tarefas</h1>

        <div className="flex gap-4 bg-blue-100 text-blue-900 py-4 px-3 rounded-xl border-l-2 mt-2">
          <div>
            <Info />
          </div>
          <p>
            Este projeto tem como objetivo praticar os conhecimentos adquiridos
            sobre o Prisma ORM, migrações de banco de dados e o uso do banco de
            dados local SQLite. Desenvolvido por <strong>Carlos</strong>.
          </p>
        </div>

        <div className="w-full flex gap-4">
          <input
            type="text"
            className="border-b border-foreground/40 flex-1 p-2 "
            placeholder="Nome da tarefa..."
            value={newTask}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setNewTask(e.target.value);
            }}
          />
          <button
            className="bg-foreground w-10 h-10 rounded-full text-background flex items-center justify-center"
            onClick={() => createNewTask()}
          >
            <Plus />
          </button>
        </div>

        {/* Tarefas Pendentes*/}
        <div className="mt-4">
          {tasks
            .filter((task) => !task.completed && !task.deleted)
            .map((task) => (
              <Task
                key={task.id}
                title={task.title}
                id={task.id}
                completed={task.completed}
                deleted={task.deleted}
                onClick={modifyTask}
              />
            ))}
        </div>

        {/* Tarefas Concluídas */}
        <details className="mt-4">
          <summary className="mb-2">Concluídos</summary>
          {tasks
            .filter((task) => task.completed && !task.deleted)
            .map((task) => (
              <Task
                key={task.id}
                title={task.title}
                id={task.id}
                completed={task.completed}
                deleted={task.deleted}
                onClick={modifyTask}
              />
            ))}
        </details>

        {/* Tarefas Descartadas */}
        <details>
          <summary className="mb-2 text-red-500">Descartadas</summary>
          {tasks
            .filter((task) => task.deleted)
            .map((task) => (
              <Task
                key={task.id}
                title={task.title}
                id={task.id}
                completed={task.completed}
                deleted={task.deleted}
                onClick={modifyTask}
              />
            ))}
        </details>
      </div>
    </div>
  );
}

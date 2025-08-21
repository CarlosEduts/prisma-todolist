import Task from "@/components/Task";
import { Info, Plus, Trash2 } from "lucide-react";

export default function Home() {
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
          />
          <button className="bg-foreground w-10 h-10 rounded-full text-background flex items-center justify-center">
            <Plus />
          </button>
        </div>

        {/* Tarefas Pendentes*/}
        <div className="mt-4">
          <Task title="Tarefa Pendente" />
        </div>

        {/* Tarefas Concluídas */}
        <details className="mt-4">
          <summary className="mb-2">Concluídos</summary>
          <Task title="Tarefa Concluída" />
        </details>

        {/* Tarefas Descartadas */}
        <details>
          <summary className="mb-2 text-red-500">Descartadas</summary>
          <Task title="Tarefa Descartada" deleted />
        </details>
      </div>
    </div>
  );
}

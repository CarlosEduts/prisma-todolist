import { Trash2 } from "lucide-react";

interface ITask {
  title: string;
  completed?: boolean;
  deleted?: boolean;
  id: number;
}

export default function Task({
  title,
  completed = false,
  deleted = false,
  id,
}: ITask) {
  return (
    <div className="h-15 flex items-center justify-between p-2 gap-3 px-4 bg-foreground/5  rounded-2xl mb-3">
      <div className="flex gap-3 items-center">
        <input
          type="checkbox"
          name=""
          id={`${id}`}
          className="w-4 h-4 bg-foreground cursor-pointer"
          defaultChecked={completed}
        />
        <p>{title}</p>
      </div>
      <div>
        {deleted ? (
          ""
        ) : (
          <Trash2 className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-600" />
        )}
      </div>
    </div>
  );
}

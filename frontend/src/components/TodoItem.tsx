import { Check, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Todo } from "@/lib/graphql";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, currentState: boolean) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const timeAgo = formatDistanceToNow(new Date(todo.created_at), {
    addSuffix: true,
  });

  return (
    <div className="task-row group">
      {/* Checkbox */}
      <button
        className="task-checkbox active:scale-90 transition-transform"
        data-checked={todo.is_completed}
        onClick={() => onToggle(todo.id, todo.is_completed)}
        aria-label={todo.is_completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.is_completed && (
          <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
        )}
      </button>

      {/* Title */}
      <span
        className={`task-text flex-1 truncate ${
          todo.is_completed ? "task-text-completed" : ""
        }`}
      >
        {todo.title}
      </span>

      {/* Metadata */}
      <span className="task-metadata hidden sm:block">{timeAgo}</span>

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive ml-1"
        aria-label="Delete task"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default TodoItem;

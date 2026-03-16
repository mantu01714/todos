import { useState, useRef } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { useSignOut } from "@nhost/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  GET_TODOS,
  INSERT_TODO,
  UPDATE_TODO,
  DELETE_TODO,
  DELETE_COMPLETED,
  type Todo,
} from "@/lib/graphql";
import TodoItem from "./TodoItem";

const itemVariants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.15, ease: [0.2, 0, 0, 1] as const },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.15, ease: [0.2, 0, 0, 1] as const },
  },
};

const TodoApp = () => {
  const [newTitle, setNewTitle] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const { signOut } = useSignOut();

  const { data, loading, error } = useQuery<{ todos: Todo[] }>(GET_TODOS, {
    pollInterval: 5000,
  });

  const [insertTodo] = useMutation(INSERT_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const [updateTodo] = useMutation(UPDATE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const [deleteTodo] = useMutation(DELETE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const [deleteCompleted] = useMutation(DELETE_COMPLETED, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const handleCreate = async (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newTitle.trim()) {
      await insertTodo({ variables: { title: newTitle.trim() } });
      setNewTitle("");
    }
  };

  const handleToggle = async (id: string, currentState: boolean) => {
    await updateTodo({
      variables: { id, is_completed: !currentState },
    });
  };

  const handleDelete = async (id: string) => {
    await deleteTodo({ variables: { id } });
  };

  const todos = data?.todos || [];
  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.is_completed;
    if (filter === "completed") return t.is_completed;
    return true;
  });
  const activeCount = todos.filter((t) => !t.is_completed).length;
  const completedCount = todos.filter((t) => t.is_completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[640px] px-4 pb-16">
        {/* Header */}
        <div className="sticky-header py-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-sm font-semibold text-foreground">Tasks</h1>
            <button
              onClick={() => signOut()}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              sign out
            </button>
          </div>

          {/* Input */}
          <div className="task-card">
            <div className="px-4">
              <input
                ref={inputRef}
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={handleCreate}
                placeholder="add a task..."
                className="task-input"
                autoFocus
              />
            </div>
          </div>
        </div>

        {/* Filters & Counter */}
        <div className="flex items-center justify-between mt-4 mb-3">
          <div className="flex items-center gap-3">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs font-medium transition-colors ${
                  filter === f
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="task-metadata task-counter">
            {activeCount} remaining
          </span>
        </div>

        {/* Todo List */}
        {loading ? (
          <div className="task-card">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="task-row">
                <div className="h-4 w-4 rounded-[4px] bg-muted animate-pulse" />
                <div className="h-3.5 rounded bg-muted animate-pulse flex-1 max-w-[200px]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="task-card p-4">
            <p className="text-xs text-destructive font-medium">
              Failed to load tasks. Check your Nhost configuration.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-muted-foreground">
              {filter === "all"
                ? "No tasks yet."
                : filter === "active"
                ? "No active tasks."
                : "No completed tasks."}
            </p>
          </div>
        ) : (
          <div className="task-card overflow-hidden">
            <AnimatePresence mode="popLayout">
              {filtered.map((todo) => (
                <motion.div
                  key={todo.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  layout
                >
                  <TodoItem
                    todo={todo}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Clear completed */}
        {completedCount > 0 && (
          <div className="mt-3 flex justify-end">
            <button
              onClick={() => deleteCompleted()}
              className="text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              clear completed ({completedCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;

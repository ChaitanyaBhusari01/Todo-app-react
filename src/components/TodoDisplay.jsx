import React from "react";

export default function TodoDisplay({ todos, onUpdate, onRemove }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "bg-amber-500";
      case "in-progress":
        return "bg-blue-500";
      case "completed":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-6 border border-slate-200">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Current Queue
      </h2>

      {todos.length === 0 ? (
        <p className="text-sm text-slate-500">No todos yet</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-slate-50 p-4 rounded-md border border-slate-100"
            >
              {/* Left side: Task + Badge */}
              <div className="flex items-center gap-3">
                <strong className="text-slate-800">{todo.name}</strong>

                <span
                  className={`px-2 py-1 rounded-full text-white text-xs ${getStatusColor(
                    todo.status
                  )}`}
                >
                  {todo.status}
                </span>
              </div>

              {/* Right side: Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    onUpdate(
                      todo.id,
                      todo.status === "waiting"
                        ? "in-progress"
                        : todo.status === "in-progress"
                        ? "completed"
                        : "waiting"
                    )
                  }
                  className="px-3 py-1 text-sm rounded-md border border-slate-300 hover:bg-slate-100 transition"
                >
                  Next
                </button>

                <button
                  onClick={() => onRemove(todo.id)}
                  className="px-3 py-1 text-sm rounded-md border border-rose-300 text-rose-600 hover:bg-rose-50 transition"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

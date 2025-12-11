import React, { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;
    onAdd({ name });
    setName("");
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-6 border border-slate-200">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Add a Task
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input Field */}
        <div className="flex flex-col">
          <label
            htmlFor="task"
            className="text-sm font-medium text-slate-600 mb-1"
          >
            Task Name
          </label>

          <input
            id="task"
            className="
              w-full px-3 py-2
              border border-slate-300
              rounded-md
              focus:outline-none focus:ring-2
              focus:ring-blue-400
              transition
            "
            placeholder="Enter the task"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="
              bg-blue-600 text-white
              px-4 py-2 rounded-md text-sm
              hover:bg-blue-700
              transition
            "
          >
            Add Task
          </button>

          <button
            type="button"
            onClick={() => setName("")}
            className="
              px-4 py-2 rounded-md text-sm
              border border-slate-300
              text-slate-600
              hover:bg-slate-100
              transition
            "
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

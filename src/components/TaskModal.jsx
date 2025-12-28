import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function TaskModal({ item, onClose }) {
  const { updateItem } = useAppContext();

  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [priority, setPriority] = useState(item.priority);
  const [status, setStatus] = useState(item.status);

  const handleSave = () => {
    updateItem({
      ...item,
      title,
      description,
      priority,
      status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 w-full max-w-md p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Edit Task</h2>

        <input
          className="w-full p-2 mb-2 border rounded dark:bg-gray-800"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-2 mb-2 border rounded dark:bg-gray-800"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full p-2 mb-2 border rounded dark:bg-gray-800"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Low">Low</option>
        </select>

        <select
          className="w-full p-2 mb-4 border rounded dark:bg-gray-800"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

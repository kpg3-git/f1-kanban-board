import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function CreateForm({ status }) {
  const { addItem } = useAppContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("High");

  const handleCreate = () => {
    if (!title.trim()) {
      alert("Title is required!");
      return;
    }

    addItem({
      title,
      description,
      priority,
      status,
    });

    setTitle("");
    setDescription("");
    setPriority("High");
  };

  return (
    <div className="mb-4 space-y-2">
      <input
        className="w-full border p-2 rounded"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 rounded"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="flex gap-4 text-sm">
        <label>
          <input
            type="radio"
            checked={priority === "High"}
            onChange={() => setPriority("High")}
          />{" "}
          High
        </label>

        <label>
          <input
            type="radio"
            checked={priority === "Low"}
            onChange={() => setPriority("Low")}
          />{" "}
          Low
        </label>
      </div>

      <button
        onClick={handleCreate}
        className="bg-blue-600 text-white px-4 py-1 rounded"
      >
        CREATE
      </button>
    </div>
  );
}

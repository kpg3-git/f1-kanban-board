import { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import Column from "./Column";
import { useAppContext } from "../context/AppContext";

export default function Board() {
  const { moveItem, updateItem, deleteItem } = useAppContext();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over) moveItem(active.id, over.id);
  };

  return (
    <>
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white mt-10">
          Kanban Board
        </h1>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Column title="To Do" columnKey="todo" onView={setSelectedItem} />
          <Column title="In Progress" columnKey="progress" onView={setSelectedItem} />
          <Column title="Done" columnKey="done" onView={setSelectedItem} />
        </div>
      </DndContext>

      {selectedItem && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-6 rounded w-[90%] max-w-md">
            <h2 className="font-bold text-lg mb-2">
              {selectedItem.title}
            </h2>

            <p className="text-sm mb-2">
              {selectedItem.description}
            </p>

            <p className="text-xs mb-4">
              Priority: {selectedItem.priority}
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  updateItem(selectedItem.id, selectedItem);
                  setSelectedItem(null);
                }}
                className="text-blue-600"
              >
                Update
              </button>

              <button
                onClick={() => {
                  deleteItem(selectedItem.id);
                  setSelectedItem(null);
                }}
                className="text-red-600"
              >
                Delete
              </button>

              <button
                onClick={() => setSelectedItem(null)}
                className="ml-auto"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

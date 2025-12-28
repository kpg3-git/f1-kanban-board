import { useDroppable } from "@dnd-kit/core";
import Card from "./Card";
import CreateForm from "./CreateForm";
import { useAppContext } from "../context/AppContext";

export default function Column({ title, columnKey, onView }) {
  const { items } = useAppContext();
  const { setNodeRef } = useDroppable({ id: columnKey });

  const filtered = items.filter(
    (item) => item.status === columnKey
  );

  return (
    <div
      ref={setNodeRef}
      className="bg-white dark:bg-gray-800 p-4 rounded shadow"
    >
      <h2 className="font-bold mb-3">{title}</h2>

      <CreateForm status={columnKey} />

      <div className="mt-4">
        {filtered.map((item) => (
          <Card
            key={item.id}
            item={item}
            onView={onView}
          />
        ))}
      </div>
    </div>
  );
}

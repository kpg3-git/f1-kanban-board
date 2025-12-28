import { useDraggable } from "@dnd-kit/core";

export default function Card({ item, onView }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: item.id,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gray-100 rounded p-3 mb-3 cursor-grab"
    >
      <div className="text-xs text-gray-500 mb-1">≡ Drag</div>

      <h3 className="font-semibold text-gray-800 text-base">
        {item.title}
      </h3>

      <button
        onClick={() => onView(item)}
        className="text-blue-600 text-sm mt-2"
      >
        View More
      </button>
    </div>
  );
}

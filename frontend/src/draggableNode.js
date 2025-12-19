// draggableNode.js
import './draggableNode.css';

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = 'move';
    event.currentTarget.classList.add('dragging');
  };

  const onDragEnd = (event) => {
    event.currentTarget.classList.remove('dragging');
  };

  return (
    <div
      className={`draggable-node ${type}`}
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
    >
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};

import { Handle, Position } from 'reactflow';
import './nodes.css';

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
}) => {
  return (
    <div className={`node node-${title.toLowerCase()}`}>
      {/* Input Handles */}
      {inputs.map((input) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: input.top || '50%' }}
        />
      ))}

      <div className="node-header">{title}</div>

      <div className="node-body">{children}</div>

      {/* Output Handles */}
      {outputs.map((output) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: output.top || '50%' }}
        />
      ))}
    </div>
  );
};

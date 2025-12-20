import { useEffect, useMemo, useRef, useState } from "react";
import { BaseNode } from "./BaseNode";

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [currText]);

  const variables = useMemo(() => {
    const matches = [...currText.matchAll(VARIABLE_REGEX)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [currText]);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((v) => ({ id: v, label: v }))}
      outputs={[{ id: `${id}-output` }]}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Type text with {{ variables }}"
        />
      </label>
    </BaseNode>
  );
};

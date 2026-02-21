import React, { forwardRef } from 'react';
import { useDocumentStore } from '../../store/documentSlice';

interface TextAreaProps {
  ref?: React.Ref<HTMLTextAreaElement>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onMouseUp?: () => void;
  onSelect?: () => void;
  className?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>((props, ref) => {
  const { value, onChange, onMouseUp, onSelect, className } = props;

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={onChange}
      onMouseUp={onMouseUp}
      onSelect={onSelect}
      className={className || "w-full h-full pl-12 pr-4 pt-4 font-mono text-sm bg-transparent outline-none resize-none absolute inset-0"}
      spellCheck="false"
    />
  );
});

export default TextArea;
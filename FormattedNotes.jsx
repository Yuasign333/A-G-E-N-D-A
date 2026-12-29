import React from "react";

const TOKEN = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g;

export function FormattedNotes({ text, className = "" }) {
  if (!text) return null;

  return (
    <p className={`whitespace-pre-line ${className}`}>
      {String(text)
        .split(TOKEN)
        .map((part, index) => {
          if (!part) return null;
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={index} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("__") && part.endsWith("__")) {
            return (
              <span key={index} className="underline">
                {part.slice(2, -2)}
              </span>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return (
              <em key={index} className="italic">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <React.Fragment key={index}>{part}</React.Fragment>;
        })}
    </p>
  );
}

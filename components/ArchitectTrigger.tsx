"use client";

import { OPEN_EVENT } from "./SolutionsArchitect";

/** Button that opens the Solutions Architect chat (optionally sending a first message). */
export default function ArchitectTrigger({
  children,
  className = "btn btn-primary btn-lg",
  message,
}: {
  children: React.ReactNode;
  className?: string;
  message?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { message } }))}
    >
      {children}
    </button>
  );
}

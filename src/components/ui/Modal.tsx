"use client";

import { useEffect, useRef } from "react";

type Props = { title: string; onClose: () => void; children: React.ReactNode };

/** Render it only while it should be open. The dialog element traps focus and handles Escape. */
export default function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="modal-box">
        <h2 className="mb-4 text-2xl font-bold">{title}</h2>
        {children}
      </div>
      <button type="button" className="modal-backdrop" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}

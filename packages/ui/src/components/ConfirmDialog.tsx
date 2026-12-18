"use client";
import { useEffect, useRef } from "react";
export function ConfirmDialog({
  title,
  onClose,
  confirm,
}: {
  title: string;
  onClose: () => void;
  confirm: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={onClose} aria-label={title}>
      <h2>{title}</h2>
      <p>Are you sure you want to cancel this schedule?</p>
      <button className="primary" onClick={confirm}>
        Yes, Cancel
      </button>
      <button onClick={onClose}>No, Don’t Cancel</button>
    </dialog>
  );
}

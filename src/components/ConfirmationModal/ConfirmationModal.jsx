import { useEffect, useRef } from "react";
import { FaExclamationTriangle, FaTrashAlt } from "react-icons/fa";
import styles from "./ConfirmationModal.module.css";

export default function ConfirmationModal({
  isOpen,
  title,
  description,
  confirmText = "Eliminar",
  cancelText = "Cancelar",
  isConfirming = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return undefined;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  const manejarCancelacion = (event) => {
    event.preventDefault();
    if (!isConfirming) onCancel();
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="confirmation-title"
      aria-describedby="confirmation-description"
      onCancel={manejarCancelacion}
    >
      <div className={styles.content}>
        <span className={styles.icon} aria-hidden="true">
          <FaExclamationTriangle />
        </span>

        <h2 className={styles.title} id="confirmation-title">
          {title}
        </h2>
        <p className={styles.description} id="confirmation-description">
          {description}
        </p>

        <div className={styles.actions}>
          <button
            className={styles.cancelButton}
            type="button"
            onClick={onCancel}
            disabled={isConfirming}
          >
            {cancelText}
          </button>
          <button
            className={styles.confirmButton}
            type="button"
            onClick={onConfirm}
            disabled={isConfirming}
          >
            <FaTrashAlt aria-hidden="true" />
            {isConfirming ? "Eliminando…" : confirmText}
          </button>
        </div>
      </div>
    </dialog>
  );
}

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./CartFeedbackToast.module.css";

export default function CartFeedbackToast({ type, message, onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 5000);
    return () => window.clearTimeout(timer);
  }, [onDismiss]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`${styles.toast} ${type === "error" ? styles.error : ""}`}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      {type === "error" ? (
        <FaExclamationCircle className={styles.icon} aria-hidden="true" />
      ) : (
        <FaCheckCircle className={styles.icon} aria-hidden="true" />
      )}

      <div className={styles.messageGroup}>
        <p className={styles.message}>{message}</p>
        {type !== "error" && (
          <Link className={styles.cartLink} to="/carrito" onClick={onDismiss}>
            Ver carrito
          </Link>
        )}
      </div>

      <button
        className={styles.closeButton}
        type="button"
        onClick={onDismiss}
        aria-label="Cerrar aviso"
      >
        <FaTimes aria-hidden="true" />
      </button>
    </div>,
    document.body,
  );
}

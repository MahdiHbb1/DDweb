import React from "react";
import { useOrder } from "../context/OrderContext.jsx";
import { Icon } from "./Icons.jsx";

export function Toast() {
  const { toast } = useOrder();
  if (!toast) return null;

  return (
    <div
      className={`toast-box${toast.type === "error" ? " toast-box--error" : ""}`}
      role="status"
      aria-live="polite"
    >
      <Icon name={toast.type === "error" ? "alert" : "check"} size={18} />
      <span>{toast.message}</span>
    </div>
  );
}

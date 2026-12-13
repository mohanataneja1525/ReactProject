import React from "react";

// Reusable Controlled Input Component with Validation Support
export default function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  error = "",
  required = false,
  as = "input",
  options = [],
}) {
  return (
    <div className="input-field-group" style={{ marginBottom: "12px", display: "flex", flexDirection: "column" }}>
      <label
        htmlFor={name}
        style={{ fontSize: "13px", fontWeight: "600", marginBottom: "4px", color: "var(--text)" }}
      >
        {label} {required && <span style={{ color: "var(--red)" }}>*</span>}
      </label>

      {as === "select" ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          style={{
            padding: "8px 12px",
            borderRadius: "var(--radius-sm)",
            border: `1px solid ${error ? "var(--red)" : "var(--border)"}`,
            backgroundColor: error ? "var(--red-soft)" : "var(--surface)",
            color: "var(--text)",
            outline: "none",
            fontSize: "14px",
          }}
        >
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          style={{
            padding: "8px 12px",
            borderRadius: "var(--radius-sm)",
            border: `1px solid ${error ? "var(--red)" : "var(--border)"}`,
            backgroundColor: error ? "var(--red-soft)" : "var(--surface)",
            color: "var(--text)",
            outline: "none",
            fontSize: "14px",
          }}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            padding: "8px 12px",
            borderRadius: "var(--radius-sm)",
            border: `1px solid ${error ? "var(--red)" : "var(--border)"}`,
            backgroundColor: error ? "var(--red-soft)" : "var(--surface)",
            color: "var(--text)",
            outline: "none",
            fontSize: "14px",
          }}
        />
      )}

      {/* Field-level validation error message */}
      {error && (
        <span
          style={{
            color: "var(--red)",
            fontSize: "12px",
            fontWeight: "500",
            marginTop: "3px",
          }}
        >
          ⚠️ {error}
        </span>
      )}
    </div>
  );
}

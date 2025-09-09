import React from "react";
import clsx from "clsx";

/**
 * Reusable Button Component
 * 
 * Props:
 * - variant: "primary" | "secondary" | "outline" | "danger"
 * - size: "sm" | "md" | "lg"
 * - onClick: function
 * - children: button text / elements
 * - className: extra Tailwind classes
 */
export default function Button({
  variant = "primary",
  size = "md",
  onClick,
  children,
  className = "",
  disabled = false,
  type = "button"
}) {
  const baseStyles =
    "rounded-2xl font-semibold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    outline: "border border-gray-400 text-gray-800 hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-md"
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
}

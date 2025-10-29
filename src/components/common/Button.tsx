"use client";

import React, { ReactNode } from "react";

interface ButtonProps {
  label?: string;
  children?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger" | "success";
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  showLabel?: boolean;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
}

const Button: React.FC<ButtonProps> = ({
  label,
  children,
  icon,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  showLabel = true,
  showIcon = true,
  iconPosition = "left",
}) => {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 p-2 rounded-lg font-medium transition duration-200 focus:outline-none";

  const variantStyles: Record<string, string> = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    success: "bg-green-600 hover:bg-green-700 text-white",
  };

  const disabledStyle = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variantStyles[variant]} ${disabledStyle} ${className}`}
    >
      {showIcon && icon && iconPosition === "left" && (
        <span className="text-lg">{icon}</span>
      )}
      {showLabel && (label || children)} 
      {showIcon && icon && iconPosition === "right" && (
        <span className="text-lg">{icon}</span>
      )}
    </button>
  );
};

export default Button;

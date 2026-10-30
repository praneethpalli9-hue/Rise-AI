import { ReactNode } from "react";

interface CardProps {
  children?: ReactNode;
  className?: string;
  dark?: boolean;
  icon?: ReactNode;
  title?: string;
  description?: string;
}

export function Card({ children, className = "", dark = false }: CardProps) {
  return (
    <div
      className={`rounded-xl p-6 ${
        dark
          ? "bg-card-dark border border-card-dark-border"
          : "bg-light-card border border-card-border shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function IconCard({ icon, title, description, dark = false, className = "" }: CardProps) {
  return (
    <Card dark={dark} className={className}>
      {icon && <div className={`mb-4 ${dark ? "text-accent-cyan" : "text-label"}`}>{icon}</div>}
      {title && (
        <h3
          className={`mb-2 text-lg font-semibold ${
            dark ? "text-white" : "text-text-light"
          }`}
        >
          {title}
        </h3>
      )}
      {description && (
        <p
          className={`text-sm leading-relaxed ${
            dark ? "text-text-dark-muted" : "text-text-light-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Card>
  );
}

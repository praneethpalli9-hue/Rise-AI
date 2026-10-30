interface SectionLabelProps {
  children: React.ReactNode;
  dark?: boolean;
}

export function SectionLabel({ children, dark = false }: SectionLabelProps) {
  return (
    <span
      className={`text-xs font-semibold uppercase tracking-[0.1em] ${
        dark ? "text-accent-cyan" : "text-label"
      }`}
    >
      {children}
    </span>
  );
}

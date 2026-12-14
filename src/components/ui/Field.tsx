import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  aside?: ReactNode;
  children: ReactNode;
}

export default function Field({ label, aside, children }: FieldProps) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <label className="text-base font-semibold text-slate-700">{label}</label>
        {aside}
      </div>
      {children}
    </div>
  );
}

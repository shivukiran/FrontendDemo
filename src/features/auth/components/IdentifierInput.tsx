import type { ChangeEventHandler } from "react";
import { CircleCheck } from "lucide-react";
import Input from "@/components/ui/Input";
import { parseIdentifier } from "@/utils/validators";

interface IdentifierInputProps {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export default function IdentifierInput({ value, onChange }: IdentifierInputProps) {
  return (
    <Input
      name="identifier"
      value={value}
      onChange={onChange}
      placeholder="name@company.com or mobile"
      autoComplete="username"
      required
      leading={<span className="border-r border-slate-300 px-5 py-4 text-sm font-semibold">+91</span>}
      trailing={parseIdentifier(value) && <CircleCheck className="mr-5 h-6 w-6 shrink-0 text-gold-700" />}
    />
  );
}

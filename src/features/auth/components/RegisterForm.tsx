import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormError from "@/components/ui/FormError";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import { parseIdentifier } from "@/utils/validators";
import { useAuth } from "../hooks/useAuth";
import { registerSchema } from "../schemas/authSchema";
import IdentifierInput from "./IdentifierInput";
import SocialButtons from "./SocialButtons";

const initialForm = { name: "", identifier: "", password: "", confirm: "", agree: false };

export default function RegisterForm() {
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const set = (key: keyof typeof initialForm) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    register.reset();

    const result = registerSchema.safeParse(form);
    const id = parseIdentifier(form.identifier);
    if (!result.success || !id) return setError(result.error?.issues[0].message ?? "");

    register.mutate({ ...id, name: form.name.trim(), password: form.password });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field label="Full name">
        <Input
          value={form.name}
          onChange={set("name")}
          placeholder="As on your government ID"
          autoComplete="name"
          required
        />
      </Field>

      <Field label="Mobile number or email address">
        <IdentifierInput value={form.identifier} onChange={set("identifier")} />
      </Field>

      <Field label="Password">
        <PasswordInput value={form.password} onChange={set("password")} autoComplete="new-password" />
      </Field>

      <Field label="Confirm password">
        <PasswordInput name="confirm" value={form.confirm} onChange={set("confirm")} autoComplete="new-password" />
      </Field>

      <label className="flex items-start gap-3 text-base text-slate-600">
        <input
          type="checkbox"
          checked={form.agree}
          onChange={set("agree")}
          className="mt-1 h-5 w-5 accent-[#0f1f44]"
        />
        I agree to the Terms of Service and Privacy Policy.
      </label>

      <FormError message={error || register.error?.message} />
      {register.isSuccess && (
        <p role="status" className="text-emerald-700">Account created. You can now log in.</p>
      )}

      <Button type="submit" disabled={register.isPending}>
        {register.isPending ? "Creating account…" : <>Create account <ArrowRight className="h-5 w-5" /></>}
      </Button>

      <SocialButtons />
    </form>
  );
}

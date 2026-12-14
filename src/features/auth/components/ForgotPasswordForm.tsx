import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import Button, { buttonClass } from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormError from "@/components/ui/FormError";
import { ROUTES } from "@/utils/constants";
import { parseIdentifier } from "@/utils/validators";
import { useAuth } from "../hooks/useAuth";
import { forgotPasswordSchema } from "../schemas/authSchema";
import IdentifierInput from "./IdentifierInput";

export default function ForgotPasswordForm() {
  const { forgotPassword } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    forgotPassword.reset();

    const result = forgotPasswordSchema.safeParse({ identifier });
    const id = parseIdentifier(identifier);
    if (!result.success || !id) return setError(result.error?.issues[0].message ?? "");

    forgotPassword.mutate(id);
  }

  if (forgotPassword.isSuccess)
    return (
      <div className="space-y-6">
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-base text-emerald-800">
          If an account exists for that email or number, we've sent reset instructions.
        </p>
        <Link to={ROUTES.login} className={buttonClass}>Back to login</Link>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field label="Mobile number or email address">
        <IdentifierInput value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
      </Field>
      <FormError message={error || forgotPassword.error?.message} />
      <Button type="submit" disabled={forgotPassword.isPending}>
        {forgotPassword.isPending ? "Sending…" : "Send reset instructions"}
      </Button>
      <p className="text-center text-lg">
        <Link to={ROUTES.login} className="font-medium text-gold-700 hover:underline">Back to login</Link>
      </p>
    </form>
  );
}

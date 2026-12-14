import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormError from "@/components/ui/FormError";
import PasswordInput from "@/components/ui/PasswordInput";
import { ROUTES } from "@/utils/constants";
import { parseIdentifier } from "@/utils/validators";
import { useAuth } from "../hooks/useAuth";
import { loginSchema } from "../schemas/authSchema";
import IdentifierInput from "./IdentifierInput";
import SocialButtons from "./SocialButtons";

export default function LoginForm() {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    login.reset();

    const result = loginSchema.safeParse({ identifier, password });
    const id = parseIdentifier(identifier);
    if (!result.success || !id) return setError(result.error?.issues[0].message ?? "");

    login.mutate({ ...id, password }); // TODO: redirect once a post-login page exists
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <Field label="Mobile number or email address">
        <IdentifierInput value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
      </Field>

      <div className="text-right">
        <button type="button" className="text-sm font-medium text-gold-700 hover:underline">
          Log in with One-Time Password (OTP) instead
        </button>
      </div>

      <Field
        label="Password"
        aside={
          <Link to={ROUTES.forgotPassword} className="text-base font-medium text-slate-700 hover:underline">
            Forgot password?
          </Link>
        }
      >
        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </Field>

      <FormError message={error || login.error?.message} />
      {login.isSuccess && (
        <p role="status" className="text-emerald-700">Signed in successfully.</p>
      )}

      <div className="pt-4">
        <Button type="submit" disabled={login.isPending}>
          {login.isPending ? "Signing in..." : <>Continue <ArrowRight className="h-5 w-5" /></>}
        </Button>
      </div>

      <SocialButtons />
    </form>
  );
}

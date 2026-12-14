import { Navigate, createBrowserRouter } from "react-router-dom";
import { ForgotPasswordPage, LoginPage, RegisterPage } from "@/features/auth";
import { ROUTES } from "@/utils/constants";

export const router = createBrowserRouter([
  { path: ROUTES.login, element: <LoginPage /> },
  { path: ROUTES.register, element: <RegisterPage /> },
  { path: ROUTES.forgotPassword, element: <ForgotPasswordPage /> },
  { path: "*", element: <Navigate to={ROUTES.login} replace /> },
]);

"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/login/actions";
import SubmitButton from "@/components/SubmitButton";

const initialState = {
  success: false,
  errors: {},
  message: "",
};

export default function LoginForm({ from = "/" }) {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <div>
      <form action={formAction} className="space-y-4">
        <input type="hidden" name="from" value={from} />

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg p-3"
          />
          {state.errors?.email && (
            <p className="text-red-500 text-sm">{state.errors.email}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="w-full border rounded-lg p-3"
          />
          {state.errors?.password && (
            <p className="text-red-500 text-sm">{state.errors.password}</p>
          )}
        </div>

        {state.message && (
          <p className="text-red-500 text-sm">{state.message}</p>
        )}

        <SubmitButton label="Login" />
      </form>

      <p className="text-center mt-5 text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <a href="/signup" className="underline">
          Sign up
        </a>
      </p>
    </div>
  );
}
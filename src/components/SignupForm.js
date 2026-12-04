
"use client";

import { useActionState } from "react";
import { signupAction } from "@/app/signup/actions";
import SubmitButton from "@/components/SubmitButton";

const initialState = {
  success: false,
  errors: {},
  message: "",
};

export default function SignupForm() {
  const [state, formAction] = useActionState(
    signupAction,
    initialState
  );

  return (
    <>
      <form
        action={formAction}
        className="mx-auto max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div>
          <label className="mb-2 block font-semibold">Name</label>
          <input
            name="name"
            type="text"
            required
            placeholder="Enter your name"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
          {state.errors?.name && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block font-semibold">Email</label>
          <input
            name="email"
            type="email"
            required
            placeholder="Enter your email"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
          {state.errors?.email && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block font-semibold">Password</label>
          <input
            name="password"
            type="password"
            required
            placeholder="Create a password"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
          {state.errors?.password && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.password}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Confirm Password
          </label>
          <input
            name="confirmPassword"
            type="password"
            required
            placeholder="Confirm your password"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
          {state.errors?.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.confirmPassword}
            </p>
          )}
        </div>

        {state.message && (
          <p className={`rounded-lg p-3 text-sm ${
            state.success
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}>
            {state.message}
          </p>
        )}

        <SubmitButton label="Create Account" />
      </form>

      <p className="text-center mt-5 text-sm text-gray-600">
        Already have an account?{" "}
        <a
          href="/login"
          className="text-blue-600 font-medium hover:underline"
        >
          Login
        </a>
      </p>
    </>
  );
}

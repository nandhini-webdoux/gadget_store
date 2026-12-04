
"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ label = "Submit" }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
      {pending ? "Please wait..." : label}
    </button>
  );
}

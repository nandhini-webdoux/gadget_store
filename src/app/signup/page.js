
import SignupForm from "@/components/SignupForm";

export const metadata = {
  title: "Signup | Gadget Store",
  description: "Create your Gadget Store account.",
};

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto mb-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Create Account
        </h1>
        <p className="mt-2 text-slate-600">
          Sign up to get started with Gadget Store.
        </p>
      </div>

      <SignupForm />
    </main>
  );
}

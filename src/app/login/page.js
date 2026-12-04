
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Login | Gadget Store",
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const from = params?.from || "/";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Login to your Gadget Store account
        </p>

        <LoginForm from={from} />

        
      </div>
    </main>
  );
}

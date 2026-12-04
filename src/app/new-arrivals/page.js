import Image from "next/image";

export const metadata = {
  title: "New Arrivals",
  description: "Latest incoming products fetched with 60-second ISR.",
};

export default async function NewArrivalsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;

  // 1.5 second artificial delay so loading.js is visible
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (resolvedSearchParams?.fail === "1") {
    throw new Error("Simulated failure triggered via ?fail=1");
  }

  const baseUrl = process.env.EXTERNAL_API_URL || "https://dummyjson.com";
  const res = await fetch(
    `${baseUrl}/products?limit=8&sortBy=id&order=desc`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch new arrivals (${res.status})`);
  }

  const data = await res.json();
  const items = data.products || [];
  const generatedAt = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            New Arrivals
          </h1>
          
        </div>
        
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="relative h-48 w-full bg-slate-50">
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain p-4"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  {item.brand || item.category}
                </p>
                <h2 className="mt-1 line-clamp-1 text-base font-bold text-slate-900">
                  {item.title}
                </h2>
              </div>
              <div className="mt-4 flex items-center justify-between pt-2">
                <span className="text-base font-extrabold text-slate-900">
                  ${item.price}
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  ★ {item.rating}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
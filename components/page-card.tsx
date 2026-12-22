import Link from "next/link";

type PageCardProps = {
  title: string;
  children: React.ReactNode;
  // Where the "Go back" link goes. Leave it out to hide the link.
  backHref?: string;
  backLabel?: string;
};

export function PageCard({
  title,
  children,
  backHref,
  backLabel = "Go back",
}: PageCardProps) {
  return (
    <main className="flex flex-1 items-center justify-center p-4 scheme-light-dark">
      <div className="w-full max-w-md space-y-4 rounded-lg border border-gray-400 p-6">
        {backHref && (
          <Link
            href={backHref}
            className="inline-block text-blue-700 underline hover:no-underline dark:text-blue-400"
          >
            ← {backLabel}
          </Link>
        )}
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </div>
    </main>
  );
}

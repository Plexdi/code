import Link from "next/link";

type SelectionsCardProps = {
  title: string;
  href: string;
};

export function SelectionsCard({ title, href }: SelectionsCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded border border-gray-400 px-4 py-3 font-medium hover:border-blue-700 hover:bg-blue-700 hover:text-white"
    >
      {title}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

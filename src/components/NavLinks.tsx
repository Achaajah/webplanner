"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = ["Dashboard", "Calendar", "Activities", "Categories", "Notes", "Settings"].map((n) => [n, `/${n.toLowerCase()}`]);

export default function NavLinks() {
  const path = usePathname();
  return (
    <>
      {links.map(([name, href]) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}
          className={`whitespace-nowrap rounded-xl px-4 py-3 font-semibold ${path.startsWith(href) ? "bg-primary text-white" : "text-tx2"}`}>
          {name}
        </Link>
      ))}
    </>
  );
}

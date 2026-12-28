import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>This page doesn’t exist</h1>
      <p className="lede">
        The link may be old. <Link href="/">Go to the home page</Link>.
      </p>
    </div>
  );
}

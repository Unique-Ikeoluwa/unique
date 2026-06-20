"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 dark:border-slate-700/60 py-8 px-6 text-center">
      <p className="text-sm text-slate-400 dark:text-slate-500">
        &copy; {year} Unique Ikeoluwa. All rights reserved.
      </p>
    </footer>
  );
}

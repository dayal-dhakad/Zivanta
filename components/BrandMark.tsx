import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" className={cn("h-9 w-9", className)}>
      <path d="M32 5c7 0 10 9 5 14l-5 5-5-5C22 14 25 5 32 5Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M59 32c0 7-9 10-14 5l-5-5 5-5c5-5 14-2 14 5Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M32 59c-7 0-10-9-5-14l5-5 5 5c5 5 2 14-5 14Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 32c0-7 9-10 14-5l5 5-5 5C14 42 5 39 5 32Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M32 26.5c3 3.1 4 5 4 7.1a4 4 0 1 1-8 0c0-2.1 1-4 4-7.1Z" fill="currentColor" />
    </svg>
  );
}

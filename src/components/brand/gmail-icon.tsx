export function GmailIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3.5 6.5v11A1.5 1.5 0 0 0 5 19h2V9.1L3.5 6.5Z" fill="#4285F4" />
      <path d="M17 19h2a1.5 1.5 0 0 0 1.5-1.5v-11L17 9.1V19Z" fill="#34A853" />
      <path d="M7 9.1 12 13l5-3.9V19H7V9.1Z" fill="#EA4335" />
      <path d="M3.5 6.5 12 13l2.1-1.6L5.3 5.1a1.5 1.5 0 0 0-1.8 1.4Z" fill="#C5221F" />
      <path d="m20.5 6.5-8.5 6.5-2.1-1.6 8.8-6.3a1.5 1.5 0 0 1 1.8 1.4Z" fill="#FBBC04" />
    </svg>
  );
}

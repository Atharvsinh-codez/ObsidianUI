/** Announces a copy to screen readers, and shows the message only when copying failed. */
export function CopyStatus({ status, className }: { status: string; className?: string }) {
  return <span role="status" className={status.startsWith("Unable") ? className : "sr-only"}>{status}</span>;
}

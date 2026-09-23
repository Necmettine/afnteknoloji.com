type Item = { readonly label: string; readonly detail: string };

export function TrustStrip({ items }: { items: readonly Item[] }) {
  return (
    <div className="trust-strip" role="list" aria-label="Trust indicators">
      {items.map((item) => (
        <span key={item.label} role="listitem">
          <b>{item.label}</b> — {item.detail}
        </span>
      ))}
    </div>
  );
}

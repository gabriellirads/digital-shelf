export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Carregando painel"
      className="grid gap-4 animate-pulse"
    >
      <div className="h-8 w-48 rounded bg-muted" />

      <div className="grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((index) => (
          <div
            key={index}
            className="h-28 rounded-xl bg-muted"
          />
        ))}
      </div>

      <div className="h-48 rounded-xl bg-muted" />
    </div>
  );
}
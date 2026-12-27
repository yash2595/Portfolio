export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand">404</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight">This page moved.</h1>
      <p className="mt-3 max-w-md text-ink/70">The portfolio was rebuilt into multiple pages, so old links may land here. Everything is one tap away.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/Portfolio/" className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">Go home</a>
        <a href="/Portfolio/work/" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold">See my work</a>
        <a href="/Portfolio/contact/" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold">Contact</a>
      </div>
    </main>
  );
}

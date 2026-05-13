export default function HomePage() {
  return (
    <main className="min-h-screen p-8">
      <section className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
          <p className="text-sm uppercase tracking-widest text-slate-400">Private AI for accounting firms</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Client document intelligence without outside APIs.</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Upload client files, ask grounded questions, get cited answers, and automate staff workflows with n8n.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {['Cited RAG answers', 'Client-scoped files', 'Audit logging'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <h2 className="font-semibold">{item}</h2>
                <p className="mt-2 text-sm text-slate-400">Built for privacy-first firms that need control and traceability.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

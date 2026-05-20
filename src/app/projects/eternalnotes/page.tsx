export default function EternalNotesPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="mx-auto max-w-4xl px-6 py-20">
        <a href="/" className="text-sm text-blue-400">
          ← Back to hub
        </a>

        <h1 className="mt-8 text-5xl font-bold">EternalNotes</h1>

        <p className="mt-6 text-lg text-zinc-300">
          EternalNotes is a free local-first RAG note system. You write Markdown
          notes, then ask AI questions using your own notes as the source.
        </p>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-2xl font-semibold">What it does</h2>

          <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-300">
            <li>Create and manage Markdown notes</li>
            <li>Ask AI questions using your own notes</li>
            <li>Generate summaries, quizzes, and flashcards</li>
            <li>Run locally on your own device</li>
            <li>No account required in the public version</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://github.com/William-Papps/obsidian-like-rag-system"
            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-zinc-950"
          >
            View GitHub
          </a>

          <a
            href="https://github.com/William-Papps/obsidian-like-rag-system/archive/refs/heads/main.zip"
            className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium text-white"
          >
            Download ZIP
          </a>
        </div>
      </section>
    </main>
  );
}
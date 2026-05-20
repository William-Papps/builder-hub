export default function EternalNotesPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#020617", color: "white", padding: "48px" }}>
      <a href="/" style={{ color: "#60a5fa" }}>? Back to hub</a>

      <h1 style={{ fontSize: "52px", fontWeight: "bold", marginTop: "32px" }}>
        EternalNotes
      </h1>

      <p style={{ maxWidth: "750px", marginTop: "20px", color: "#d4d4d8", fontSize: "18px" }}>
        EternalNotes is a free local-first RAG note system. You write Markdown notes,
        then ask AI questions using your own notes as the source.
      </p>

      <section style={{ marginTop: "40px", border: "1px solid #27272a", borderRadius: "20px", padding: "28px", maxWidth: "750px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "bold" }}>
          What it does
        </h2>

        <ul style={{ marginTop: "16px", color: "#d4d4d8", lineHeight: "1.8" }}>
          <li>Create and manage Markdown notes</li>
          <li>Ask AI questions using your own notes</li>
          <li>Generate summaries, quizzes, and flashcards</li>
          <li>Run locally on your own device</li>
          <li>No account required in the public version</li>
        </ul>
      </section>

      <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
        <a
          href="https://github.com/William-Papps/obsidian-like-rag-system"
          style={{ background: "white", color: "#020617", padding: "12px 18px", borderRadius: "12px", fontWeight: "bold" }}
        >
          View GitHub
        </a>

        <a
          href="https://github.com/William-Papps/obsidian-like-rag-system/archive/refs/heads/main.zip"
          style={{ border: "1px solid #3f3f46", color: "white", padding: "12px 18px", borderRadius: "12px", fontWeight: "bold" }}
        >
          Download ZIP
        </a>
      </div>
    </main>
  );
}

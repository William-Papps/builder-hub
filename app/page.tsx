export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#020617", color: "white", padding: "48px" }}>
      <p style={{ color: "#60a5fa", fontWeight: "bold" }}>
        William Papps / Jade Tools
      </p>

      <h1 style={{ fontSize: "52px", fontWeight: "bold", maxWidth: "800px", marginTop: "20px" }}>
        Free local-first tools and experiments.
      </h1>

      <p style={{ maxWidth: "700px", marginTop: "20px", color: "#d4d4d8", fontSize: "18px" }}>
        A public hub for the tools, apps, and AI systems I build. Everything here is designed
        to be simple to try, download, and run locally.
      </p>

      <section style={{ marginTop: "48px", border: "1px solid #27272a", borderRadius: "20px", padding: "28px", maxWidth: "700px" }}>
        <p style={{ color: "#60a5fa", fontSize: "14px", fontWeight: "bold" }}>
          AVAILABLE SOON
        </p>

        <h2 style={{ fontSize: "32px", fontWeight: "bold", marginTop: "10px" }}>
          EternalNotes
        </h2>

        <p style={{ color: "#d4d4d8", marginTop: "12px" }}>
          A free local-first RAG note system that lets you ask AI questions over your own Markdown notes.
        </p>

        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
          <a
            href="/projects/eternalnotes"
            style={{ background: "white", color: "#020617", padding: "12px 18px", borderRadius: "12px", fontWeight: "bold" }}
          >
            View Tool
          </a>

          <a
            href="https://github.com/William-Papps/obsidian-like-rag-system"
            style={{ border: "1px solid #3f3f46", color: "white", padding: "12px 18px", borderRadius: "12px", fontWeight: "bold" }}
          >
            GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

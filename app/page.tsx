export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-12">

      {/* HERO */}
      <section className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold leading-tight">
          Zaky Alfarizi
        </h1>

        <p className="mt-4 text-xl text-gray-300">
          AI Engineer specializing in LLM systems, RAG pipelines, and scalable information retrieval.
        </p>

        <div className="mt-6 flex gap-4">
          <a href="#" className="px-5 py-2 bg-white text-black rounded-lg font-medium hover:opacity-80">
            View Projects
          </a>
          <a href="#" className="px-5 py-2 border border-gray-500 rounded-lg hover:bg-gray-800">
            Contact
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-5xl mx-auto mt-20">
        <h2 className="text-3xl font-semibold">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {/* CARD 1 */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition">
            <h3 className="text-xl font-semibold">LLM Metadata Extraction</h3>
            <p className="mt-2 text-gray-400">
              Built a pipeline to extract structured metadata from unstructured news using strict JSON schema and hallucination control.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Impact: Used by 10,000+ users
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition">
            <h3 className="text-xl font-semibold">RAG System (Dapur AI)</h3>
            <p className="mt-2 text-gray-400">
              Designed routing-based retrieval system with reranking and query expansion.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Accuracy: ~95%
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition">
            <h3 className="text-xl font-semibold">AI Search System</h3>
            <p className="mt-2 text-gray-400">
              Built vector-based search using embeddings and OpenAI with high relevance scoring.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Retrieval Accuracy: 98%
            </p>
          </div>

          {/* CARD 4 */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition">
            <h3 className="text-xl font-semibold">Token Optimization</h3>
            <p className="mt-2 text-gray-400">
              Reduced LLM token usage by redesigning prompt architecture and moving logic to backend.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Reduction: 23%
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-4xl mx-auto mt-20">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <p className="mt-4 text-gray-400 leading-relaxed">
          I am a Computer Systems Engineering student focused on building scalable AI systems,
          particularly in LLM pipelines, retrieval-augmented generation, and information reliability.
          I enjoy solving real-world problems and turning complex data into impactful solutions.
        </p>
      </section>

      {/* CONTACT */}
      <section className="max-w-4xl mx-auto mt-20">
        <h2 className="text-3xl font-semibold">Contact</h2>
        <p className="mt-4 text-gray-400">
          Feel free to reach out for collaboration or opportunities.
        </p>

        <div className="mt-4 space-y-2 text-gray-300">
          <p>Email: zkyalfrz@gmail.com</p>
          <p>LinkedIn: linkedin.com/in/zakyalfarizi</p>
        </div>
      </section>

    </main>
  );
}
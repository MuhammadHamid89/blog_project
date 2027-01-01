import { useState } from "react";
import { askAI } from "../services/aiService";

export default function Aipractice() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!prompt.trim()) {
      setError("Please enter a question");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnswer("");

      const data = await askAI(prompt.trim());
      setAnswer(data.answer);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
      <section className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
            MERN AI DEMO
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ask the AI Assistant
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Enter a question and receive an AI-generated response from Google Gemini
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
          <form onSubmit={handleSubmit}>
            <div className="mb-2 flex items-center justify-between text-xs">
              <label htmlFor="prompt" className="font-medium text-slate-300">
                Your question
              </label>
              <span className="text-slate-500">{prompt.length}/1000</span>
            </div>

            <textarea
              id="prompt"
              rows={5}
              maxLength={1000}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={loading}
              placeholder="Example: Explain APIs in simple words"
              className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-950/80 p-4 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-amber-400 disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
              )}
              {loading ? "Generating response..." : "Ask Gemini"}
            </button>
          </form>

          {error && (
            <div className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {answer && (
            <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60">
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
                <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Response
                </h2>
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  Generated
                </span>
              </div>

              <p className="whitespace-pre-wrap px-5 py-5 text-sm leading-7 text-slate-200">
                {answer}
              </p>
            </section>
          )}
        </div>

        <p className="mt-5 text-center text-xs text-slate-600">
          AI responses may contain mistakes. Verify important information.
        </p>
      </section>
    </main>
  );
}

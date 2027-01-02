// import { useState } from "react";
// import { askAI } from "../services/aiService";

// export default function Aipractice() {
//   const [prompt, setPrompt] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!prompt.trim()) {
//       setError("Please enter a question");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");
//       setAnswer("");

//       const data = await askAI(prompt.trim());
//       setAnswer(data.answer);
//     } catch (err) {
//       setError(err.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
//       <section className="mx-auto max-w-2xl">
//         <div className="mb-8 text-center">
//           <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
//             MERN AI DEMO
//           </span>
//           <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
//             Ask the AI Assistant
//           </h1>
//           <p className="mt-2 text-sm text-slate-400">
//             Enter a question and receive an AI-generated response from Google Gemini
//           </p>
//         </div>

//         <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
//           <form onSubmit={handleSubmit}>
//             <div className="mb-2 flex items-center justify-between text-xs">
//               <label htmlFor="prompt" className="font-medium text-slate-300">
//                 Your question
//               </label>
//               <span className="text-slate-500">{prompt.length}/1000</span>
//             </div>

//             <textarea
//               id="prompt"
//               rows={5}
//               maxLength={1000}
//               value={prompt}
//               onChange={(e) => setPrompt(e.target.value)}
//               disabled={loading}
//               placeholder="Example: Explain APIs in simple words"
//               className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-950/80 p-4 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-amber-400 disabled:opacity-60"
//             />

//             <button
//               type="submit"
//               disabled={loading || !prompt.trim()}
//               className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading && (
//                 <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
//               )}
//               {loading ? "Generating response..." : "Ask Gemini"}
//             </button>
//           </form>

//           {error && (
//             <div className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
//               {error}
//             </div>
//           )}

//           {answer && (
//             <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60">
//               <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
//                 <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
//                   Response
//                 </h2>
//                 <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
//                   Generated
//                 </span>
//               </div>

//               <p className="whitespace-pre-wrap px-5 py-5 text-sm leading-7 text-slate-200">
//                 {answer}
//               </p>
//             </section>
//           )}
//         </div>

//         <p className="mt-5 text-center text-xs text-slate-600">
//           AI responses may contain mistakes. Verify important information.
//         </p>
//       </section>
//     </main>
//   );
// }

//------------------------------------------------------------------------------------

import { useState } from "react";
import { generateContent } from "../services/aiService";

const contentTypes = [
  { value: "product-description", label: "Product Description" },
  { value: "social-caption", label: "Social Media Caption" },
  { value: "professional-email", label: "Professional Email" },
  { value: "blog-introduction", label: "Blog Introduction" },
];

const tones = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "persuasive", label: "Persuasive" },
  { value: "simple", label: "Simple" },
];

const examples = [
  {
    label: "Example 1",
    contentType: "product-description",
    tone: "professional",
    topic: "Wireless headphones with noise cancellation and 30-hour battery life",
  },
  {
    label: "Example 2",
    contentType: "social-caption",
    tone: "friendly",
    topic: "Morning iced coffee and a fresh study desk setup",
  },
  {
    label: "Example 3",
    contentType: "professional-email",
    tone: "persuasive",
    topic: "Follow-up email to a client after a product demo call",
  },
];

export default function AI_Practice() {
  const [formData, setFormData] = useState({
    contentType: "product-description",
    tone: "professional",
    topic: "",
  });
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleExampleClick = (example) => {
    setFormData({
      contentType: example.contentType,
      tone: example.tone,
      topic: example.topic,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCopied(false);

    if (!formData.topic.trim()) {
      setError("Please enter a topic.");
      return;
    }

    try {
      setLoading(true);
      const data = await generateContent(formData);
      setContent(data?.content || "");
    } catch (err) {
      setError(err?.message || "Failed to generate content.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleClear = () => {
    setFormData({
      contentType: "product-description",
      tone: "professional",
      topic: "",
    });
    setContent("");
    setError("");
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-[#040914] px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-5xl">
        {/* Top Header */}
        <header className="mb-8 text-center">
          <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-amber-300 uppercase">
            Gemini AI Feature
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
            AI Content Generator
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
            Select a content type and tone, describe your topic, and generate
            ready-to-use content with Google Gemini.
          </p>
        </header>

        {/* Main 2-Column Studio */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Left Form Card */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#081020] p-6 shadow-2xl"
          >
            <div className="space-y-5">
              <div className="border-b border-slate-800/80 pb-4">
                <h2 className="text-xl font-semibold text-white">
                  Content details
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Tell Gemini what you want to create.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contentType"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Content type
                  </label>
                  <select
                    id="contentType"
                    name="contentType"
                    value={formData.contentType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#040914] px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  >
                    {contentTypes.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tone"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Writing tone
                  </label>
                  <select
                    id="tone"
                    name="tone"
                    value={formData.tone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#040914] px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  >
                    {tones.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="topic"
                    className="text-xs font-medium text-slate-300"
                  >
                    Topic or instructions
                  </label>
                  <span className="text-[11px] text-slate-500">
                    {formData.topic.length}/1000
                  </span>
                </div>
                <textarea
                  id="topic"
                  name="topic"
                  rows={6}
                  maxLength={1000}
                  value={formData.topic}
                  onChange={handleChange}
                  placeholder="Example: Wireless headphones with noise cancellation"
                  className="w-full rounded-2xl border border-slate-700/80 bg-[#040914] p-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <p className="mb-2 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                  Try an example
                </p>
                <div className="flex flex-wrap gap-2">
                  {examples.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => handleExampleClick(ex)}
                      className="rounded-lg border border-slate-700/80 bg-[#0c162b] px-3 py-1.5 text-xs text-slate-300 transition hover:border-amber-400/50 hover:text-white"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl border border-slate-700/80 bg-[#0c162b] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                Clear
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-60"
              >
                {loading ? "Generating..." : "Generate Content"}
              </button>
            </div>
          </form>

          {/* Right Output Card */}
          <section className="flex min-h-[450px] flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#081020] p-6 shadow-2xl">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Generated content
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Your Gemini response will appear here.
                  </p>
                </div>

                {content && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="shrink-0 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                )}
              </div>

              {content ? (
                <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
                  {content}
                </div>
              ) : (
                <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-[#050c19] p-6 text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-500/10 text-lg text-amber-300">
                    ✦
                  </div>
                  <p className="text-sm font-medium text-slate-200">
                    No content generated yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Complete the form and click Generate Content.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-6 text-center text-xs text-slate-600">
              AI-generated content may contain mistakes. Review it before use.
            </p>
          </section>
        </section>
      </div>
    </main>
  );
}



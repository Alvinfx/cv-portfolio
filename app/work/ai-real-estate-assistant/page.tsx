import type { Metadata } from "next";
import { WorkPageShell } from "@/app/components/WorkPageShell";

export const metadata: Metadata = {
  title: "AI Real Estate Assistant | Chidozirim Ahuakagha",
  description: "A voice-and-chat automation assistant for real estate workflows, built on n8n, Supabase, and Vapi from a 14-stage roadmap.",
};

const stack = ["n8n", "Supabase", "pgvector", "Vapi", "WhatsApp Cloud API"];

export default function AIRealEstateAssistantPage() {
  return (
    <WorkPageShell
      eyebrow="AI Development · Workflow Automation"
      title="AI Real Estate Assistant"
      description="A voice-and-chat automation assistant for real estate workflows, coordinating calls, messages, and data across a 14-stage build roadmap."
      meta={[
        { label: "Role", value: "AI Development · Automation Architecture" },
        { label: "Status", value: "In development" },
        { label: "Interfaces", value: "Voice (Vapi) · WhatsApp" },
        { label: "Approach", value: "14-stage sequential roadmap" },
      ]}
    >
      <section className="section-shell">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">System Direction</p>
            <h2 className="section-heading">One assistant across voice, chat, and data.</h2>
            <p className="body-copy mt-6">The assistant handles real estate enquiries over voice and WhatsApp, backed by a Supabase database with vector search (pgvector) for matching listings and context to what a caller is asking for.</p>
            <p className="body-copy mt-4">The build follows a 14-stage roadmap taken in strict sequence, with each stage gated on the one before it, so the system is tested and working at every step rather than assembled all at once.</p>
          </div>

          <div className="rounded-[10px] bg-[var(--color-dark)] p-6 text-[var(--color-paper)] md:p-8">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-[10px] md:text-[12px]">
              <div className="rounded-[6px] border border-[rgba(255,255,255,.14)] p-4">Voice / WhatsApp</div>
              <span className="text-[var(--color-accent-on-dark)]">→</span>
              <div className="rounded-[6px] border border-[var(--color-accent-on-dark)] bg-[rgba(157,184,216,.1)] p-4 font-semibold">Vapi Agent</div>
            </div>
            <div className="mx-auto my-5 h-8 w-px bg-[rgba(255,255,255,.18)]" />
            <div className="grid gap-3 sm:grid-cols-3">
              {["n8n Orchestration", "Supabase / pgvector", "14-Stage Roadmap"].map((item) => (
                <div key={item} className="rounded-[6px] border border-[rgba(255,255,255,.14)] p-4 text-center text-[11px]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell bg-[var(--color-surface)]">
        <div className="site-container">
          <p className="eyebrow">Verified Technology</p>
          <h2 className="section-heading">Tools used in the current build.</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((item) => <span key={item} className="tag">{item}</span>)}
          </div>
          <div className="mt-10 max-w-[820px] border-l-2 border-[var(--color-accent)] pl-5 text-[14px] leading-[1.75] text-[var(--color-ink-2)]">
            Built as a portfolio anchor for AI automation work: a real voice-and-chat system tying together orchestration, a vector-searchable database, and a gated, stage-by-stage build process.
          </div>
        </div>
      </section>
    </WorkPageShell>
  );
}

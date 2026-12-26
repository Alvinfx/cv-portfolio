import type { Metadata } from "next";
import Image from "next/image";
import { WorkPageShell } from "@/app/components/WorkPageShell";

export const metadata: Metadata = {
  title: "Channowl | Chidozirim Ahuakagha",
  description: "A live TV streaming app with a channel grid, loading channels from an M3U playlist, live on web and as a Windows app.",
};

const stack = ["Expo", "React Native", "Next.js", "M3U Playlists", "GitHub", "Vercel", "Windows App"];

export default function ChannowlPage() {
  return (
    <WorkPageShell
      eyebrow="Product Design · Software Development"
      title="Channowl"
      description="A live TV streaming app with a channel grid like a Fire Stick: pick a channel and it plays, with Sports, Movies, News, and Favorites tabs, loaded from an M3U playlist."
      meta={[
        { label: "Role", value: "Product Designer & Developer" },
        { label: "Status", value: "Live, web and Windows app" },
        { label: "Platform", value: "Web (mobile & desktop), Windows; phone and TV planned" },
        { label: "Audience", value: "Starting with Nigerian viewers" },
      ]}
    >
      <section className="section-shell">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Product Direction</p>
            <h2 className="section-heading">A simple way to find a channel and watch.</h2>
            <p className="body-copy mt-6">Channowl loads channels from an M3U playlist and presents them as a searchable, filterable grid, grouped into Sports, Movies, News, and a Favorites tab. Each channel card shows what's on, its country, and stream quality options, with a one-tap watch action.</p>
            <p className="body-copy mt-4">The name comes from Channel Owl, with an owl-eye mark ("The Eye") as the brand identity. It started as a phone app built in Expo and React Native, and now runs as a fully working web app on both mobile and desktop browsers, plus a Windows app for desktop use.</p>
          </div>

          <div className="overflow-hidden rounded-[10px] border border-[var(--color-line)] bg-[#0d0d0f]">
            <div className="relative aspect-[16/10]">
              <Image
                src="/channowl/sports-grid.jpg"
                alt="Channowl Sports tab, showing the live channel grid"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[16/10] border-t border-[rgba(255,255,255,.08)]">
              <Image
                src="/channowl/movies-grid.jpg"
                alt="Channowl Movies tab, showing the live channel grid"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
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
            The web app and the Windows app are both live and working. A native phone app, tablet support, and a Fire Stick-style TV experience are planned next. A second, ad-supported public version with only free channels is planned for wider sharing, alongside the current version kept for ongoing research and development.
          </div>
        </div>
      </section>
    </WorkPageShell>
  );
}

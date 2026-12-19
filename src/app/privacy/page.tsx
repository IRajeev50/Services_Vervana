import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks/page-hero";

export const metadata = pageMetadata({
  title: "Privacy — Vervana",
  description: "How Vervana Services Private Limited handles information sent through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy." />
      <section className="section">
        <div className="container-site prose-width space-y-5 text-ink/85">
          {/* TODO: replace with the approved privacy policy text before launch. */}
          <p className="rounded-[12px] border border-dashed border-line bg-white p-5 text-muted">
            This privacy notice is being finalised. TODO: add the approved policy text.
          </p>
        </div>
      </section>
    </>
  );
}

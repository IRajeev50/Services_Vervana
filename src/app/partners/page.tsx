import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks/page-hero";
import { LogoStrip } from "@/components/blocks/logo-strip";
import { CtaBand } from "@/components/blocks/cta-band";
import { Reveal } from "@/components/blocks/reveal";
import { ShotImage } from "@/components/blocks/shot-image";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "Who We Work With — Platforms, HoReCa, FPOs — Vervana",
  description:
    "Working with Blinkit and Zepto. HoReCa kitchens, FPO and FPC sourcing partnerships and programmes: open for more, working with a few.",
  path: "/partners",
});

function Block({
  id,
  title,
  sub,
  children,
  tinted = false,
}: {
  id: string;
  title: string;
  sub?: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tinted ? "section bg-surface-2" : "section"}>
      <div className="container-site grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id={`${id}-title`} className="text-ink">
            {title}
          </h2>
          {sub && <p className="mt-4 font-display text-xl font-medium text-olive">{sub}</p>}
        </Reveal>
        <div className="prose-width text-lg text-ink/85 lg:col-span-7">{children}</div>
      </div>
    </section>
  );
}

export default function PartnersPage() {
  return (
    <>
      <PageHero eyebrow="Partners" title="Who we work with." />

      <Block id="platforms" title="Working with Blinkit and Zepto.">
        <p>
          Daily indents, platform-spec packs and GRN-based supply. One vendor contact, one dispatch line,
          one invoice trail.
        </p>
        <LogoStrip height={28} className="mt-8" />
      </Block>

      <Block id="horeca" title="HoReCa and institutional kitchens." sub="Open for more, working with a few." tinted>
        <p>
          Daily fruits and vegetables for hotels, cloud kitchens, canteens and institutional kitchens —
          graded, packed to your portion and delivered on a fixed window. If you run a kitchen, talk to us.
        </p>
      </Block>

      <Block id="sourcing-partnerships" title="Sourcing partnerships." sub="Open for more, working with a few.">
        <p>
          We buy at the farm gate and at Azadpur. If you aggregate produce and can grade to spec, we want to
          see your crop calendar.
        </p>
        <ShotImage shot={SHOTS.packLine} label="Crate of greens" sizes="(min-width: 1024px) 30vw, 100vw" className="mt-10 max-w-sm rounded-[8px]" />
      </Block>

      <Block
        id="programmes"
        title="Programmes."
        sub="Working with a few government-linked programmes — open for more."
        tinted
      >
        <p>
          We work with farmer producer organisations on value-chain programmes. If you are running one,
          write to us.
        </p>
      </Block>

      <CtaBand title="Start a supply conversation." location="partners_cta" />
    </>
  );
}

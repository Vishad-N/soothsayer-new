import Image from "next/image";
import { AUGENT } from "@/data/content";
import { IMAGES } from "@/data/images";
import { KeycapButton } from "./ui/KeycapButton";
import { Reveal } from "./ui/Reveal";
import { AugentPlatform } from "./illustrations/AugentPlatform";
import { AugentTheme } from "./solutions/augent/AugentTheme";
import { ArcfoliosFeature } from "./ArcfoliosFeature";
import { AvantiqFeature } from "./AvantiqFeature";
import { ProductCube } from "./ProductCube";
import styles from "./AuGENT.module.css";

/** The product band: AuGENT shows first, then the box turns to AvantiQ. */
export function AuGENT() {
  return (
    <ProductCube
      label="AuGENT, AvantiQ and ArcFolios"
      className="bg-[#17001f]"
      faces={[
        { id: "augent", name: "AuGENT", node: <AugentFace /> },
        { id: "avantiq", name: "AvantiQ", node: <AvantiqFeature /> },
        { id: "arcfolios", name: "ArcFolios", node: <ArcfoliosFeature /> },
      ]}
    />
  );
}

/** "Meet AuGENT" product feature on a plum band, in the colours of the AuGENT logo. */
function AugentFace() {
  return (
    <div
      className="relative isolate flex flex-col justify-center overflow-hidden bg-[#2e013c] text-white [--color-brand:#e2c871] selection:bg-[#e2c871] selection:text-[#2e013c]"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(75%_110%_at_78%_30%,#561768_0%,#2e013c_46%,#17001f_100%)]" />
        {/* a little warm light under the vessel, so the gold has somewhere to come from */}
        <div className="absolute inset-0 bg-[radial-gradient(38%_42%_at_74%_62%,rgb(209_162_84/0.16)_0%,transparent_100%)]" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#17001f] to-transparent" />
      </div>

      <div className="container-page flex flex-col gap-8 pb-24 pt-16 lg:static lg:min-h-[646px] lg:justify-center lg:pb-16 lg:pt-4">
        {/* On desktop the column ends 32px before the art (which starts at 46.3vw), so copy never runs into the vessel */}
        <Reveal className="relative z-10 max-w-[600px] lg:max-w-[min(600px,calc(46.3vw_-_max(2rem,(100vw_-_1240px)/2)_-_2rem))]">
          <p className="font-display text-[30px] font-semibold uppercase leading-none tracking-[0.04em] text-[#e2c871] lg:text-[38px]">{AUGENT.kicker}</p>
          <h2 id="augent-title" className="mt-3">
            <Image
              src={IMAGES.augentLogo}
              alt="AuGENT — Guided Evolution of Neural Transformation"
              width={420}
              height={97}
              unoptimized
              className="h-auto w-[300px] max-w-full sm:w-[420px]"
            />
          </h2>
          <p className="mt-6 inline-block rounded-[3px] bg-[linear-gradient(105deg,#be8c44_0%,#f7e689_46%,#dfb260_74%,#be8c44_100%)] px-[26px] py-[9px] font-display text-[13px] font-semibold leading-6 tracking-[-0.02em] text-[#2e013c] sm:text-[17.5px]">
            {AUGENT.badge}
          </p>
          <p className="mt-8 max-w-[560px] font-display text-[20px] font-semibold leading-[1.27] sm:text-[21px]">{AUGENT.lead}</p>
          <p className="mt-6 max-w-[570px] text-base leading-[1.6] text-white/80">{AUGENT.body}</p>
          <AugentTheme>
            <KeycapButton href={AUGENT.cta.href} fullWidthMobile className="mt-8 self-stretch sm:self-start">{AUGENT.cta.label}</KeycapButton>
          </AugentTheme>
        </Reveal>

        <div className="pointer-events-none relative -mx-4 sm:mx-0 lg:absolute lg:-right-[2.3vw] lg:top-1/2 lg:w-[56vw] lg:max-w-[1000px] lg:-translate-y-1/2">
          <Reveal delay={0.15}>
            <AugentPlatform className={`h-auto w-full ${styles.art}`} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

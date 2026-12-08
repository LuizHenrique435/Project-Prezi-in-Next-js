"use client";

import { useTranslations } from "next-intl";
import { QRCodeSVG } from "qrcode.react";
import {
  ALL_PARTNERS,
  BY_ID,
  COMPANY,
  COMPANY_IDS,
  PARTNERS,
  TOTEM,
  WELCOME_PHOTO,
  hd,
  type CompanyId,
  type NodeInfo,
} from "@/data/content";
import { Art, ICON } from "./Art";

// Camadas de fundo: a primeira que existir aparece. Assim uma foto em alta resolução (public/img/hd) vence a do site,
// e se nada existir sobra a foto principal da empresa ou a cor de fundo.
const Photo = ({
  srcs,
  className = "",
}: {
  srcs: string[];
  className?: string;
}) => (
  <div
    className={`photo ${className}`}
    style={{ backgroundImage: srcs.map((u) => `url(${u})`).join(", ") }}
  />
);

function Qr({ url, size }: { url: string; size: number }) {
  return (
    <QRCodeSVG
      value={url}
      size={size}
      bgColor="#ffffff"
      fgColor="#14191d"
      marginSize={2}
    />
  );
}

export function Logo({ c }: { c: CompanyId | "group" }) {
  const t = useTranslations();
  const group = c === "group";
  const { logoDark, logoLight } = group
    ? {
        logoDark: "/logos/grupo-cor-escuro.png",
        logoLight: "/logos/grupo-cor.png",
      }
    : COMPANY[c];
  return (
    <span
      className={group ? "logo logo-group" : "logo"}
      role="img"
      aria-label={group ? t("welcome.group") : t(`companies.${c}.name`)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-dark" src={logoDark} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-light" src={logoLight} alt="" />
    </span>
  );
}

function SlideWatermark() {
  return (
    <div className="slide-watermark" aria-hidden="true">
      <Logo c="group" />
    </div>
  );
}

/* Miniatura que aparece no slide do pai enquanto o filho está distante. */
export function CardFace({ node }: { node: NodeInfo }) {
  const t = useTranslations("companies");
  const summary = useTranslations("overview.summary");
  if (node.kind === "company") {
    const company = node.company!;
    return (
      <>
        <Logo c={company} />
        <strong>{t(`${company}.name`)}</strong>
        <div className="company-card-description">
          <p>{t(`${company}.cardLabel`)}</p>
          <p>{summary(`${company}.text`)}</p>
        </div>
      </>
    );
  }
  if (node.kind === "service") {
    return (
      <>
        <Logo c={node.company!} />
        <div className="wc-text">
          <strong>{t(`${node.company}.role`)}</strong>
          <span>{t(`${node.company}.roleText`)}</span>
        </div>
      </>
    );
  }
  return (
    <>
      <strong>{t(`${node.company}.modules.${node.module}.title`)}</strong>
      <span>{t(`${node.company}.modules.${node.module}.text`)}</span>
    </>
  );
}

function Welcome({ onStart }: { onStart?: () => void }) {
  const t = useTranslations("welcome");
  return (
    <div className="slide welcome">
      <SlideWatermark />
      <Photo srcs={[WELCOME_PHOTO]} className="wphoto" />
      <div className="wcopy">
        <Logo c="group" />
        <h1 className="display">{t("title")}</h1>
        <p className="lead">{t("text")}</p>
        <button
          className="welcome-start"
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={onStart}
        >
          {t("start")}
        </button>
      </div>
      <p className="hint">{t(TOTEM ? "totemHint" : "hint")}</p>
    </div>
  );
}

function About() {
  const t = useTranslations("about");
  const stats = t.raw("stats") as { value: string; label: string }[];
  return (
    <div className="slide about">
      <SlideWatermark />
      <div className="stripe" />
      <div className="about-copy">
        <h2 className="title">{t("title")}</h2>
        <p className="about-headline">{t("headline")}</p>
        <p className="lead">{t("lead")}</p>
        <p className="sectors">{t("sectors")}</p>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.value}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <p className="pick">{t("pick")}</p>
    </div>
  );
}

function Company({ node }: { node: NodeInfo }) {
  const c = node.company!;
  const d = COMPANY[c];
  const t = useTranslations("companies");
  const u = useTranslations("ui");
  return (
    <div className="slide company" data-company={c}>
      <Photo srcs={[hd(c, "hero"), d.hero]} className="hero" />
      <div className="company-copy">
        <Logo c={c} />
        <h2 className="title">{t(`${c}.tagline`)}</h2>
        <p className="lead">{t(`${c}.intro`)}</p>
      </div>
      <p className="pick modules-hint">{u("modules")}</p>
      <div className="foot">
        <button className="back" data-fly="about">
          {u("back")}
        </button>
        <div className="site">
          <Qr url={d.site} size={120} />
          <span>{d.siteLabel}</span>
        </div>
      </div>
    </div>
  );
}

function Module({ node }: { node: NodeInfo }) {
  const c = node.company!;
  const m = node.module!;
  const t = useTranslations(`companies.${c}.modules.${m}`);
  const u = useTranslations("ui");
  const img = COMPANY[c].modules.find((x) => x.id === m)!.img;
  const points = t.raw("points") as string[];
  return (
    <div className="slide module">
      {/* A foto fica em moldura de tamanho limitado: ampliar menos mantém a nitidez. */}
      <div className="frame">
        <Photo srcs={[hd(c, m), img, COMPANY[c].hero]} />
        <i className="cn tl" />
        <i className="cn tr" />
        <i className="cn bl" />
        <i className="cn br" />
      </div>
      <div className="ruler" />
      <div className="module-copy">
        <Logo c={c} />
        <h2 className="title">{t("title")}</h2>
        <p className="lead">{t("text")}</p>
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      <button className="back" data-fly={node.parent}>
        {u("back")}
      </button>
    </div>
  );
}

function What() {
  const t = useTranslations("what");
  const d = useTranslations("detail");
  return (
    <div className="slide what">
      <SlideWatermark />
      <h2 className="title">{t("title")}</h2>
      <p className="lead">{t("lead")}</p>
      <div className="band">
        <p className="band-title">{d("bandTitle")}</p>
        <div className="chips">
          {ALL_PARTNERS.map((p) => (
            <span key={p} className="chip">
              {p}
            </span>
          ))}
          <span className="chip more-chip">{d("more")}</span>
        </div>
      </div>
      <p className="pick wpick">{d("pick")}</p>
    </div>
  );
}

function Service({ node }: { node: NodeInfo }) {
  const c = node.company!;
  const t = useTranslations("detail");
  const co = useTranslations("companies");
  const u = useTranslations("ui");
  return (
    <div className="slide service">
      <div className="service-copy">
        <div className="service-head">
          <div className="ico">
            <Art kind={ICON[c]} strokeWidth={3} />
          </div>
          <Logo c={c} />
        </div>
        <h2 className="title">{t(`${c}.headline`)}</h2>
        <p className="lead">{t(`${c}.lead`)}</p>
        <h3 className="sub">{t("doTitle")}</h3>
        <ul>
          {COMPANY[c].modules.map((m) => (
            <li key={m.id}>{co(`${c}.modules.${m.id}.title`)}</li>
          ))}
        </ul>
      </div>
      <div className="service-partners">
        <h3 className="sub">{t("partnersTitle")}</h3>
        <div className="chips big">
          {PARTNERS[c].map((p) => (
            <span key={p} className="chip">
              {p}
            </span>
          ))}
          <span className="chip more-chip">{t("more")}</span>
        </div>
      </div>
      <button className="back" data-fly="what">
        {u("back")}
      </button>
    </div>
  );
}

function Social() {
  const t = useTranslations("social");
  const u = useTranslations("ui");
  return (
    <div className="slide social">
      <SlideWatermark />
      <h2 className="title">{t("title")}</h2>
      <p className="lead">{t("lead")}</p>
      <div className="cols">
        {COMPANY_IDS.map((id) => {
          const links = [
            { label: u("site"), url: COMPANY[id].site },
            ...COMPANY[id].socials,
          ];
          return (
            <div
              key={id}
              className="scol"
              data-company={id}
              style={{ ["--c" as string]: COMPANY[id].color }}
            >
              <Logo c={id} />
              <div className="qrs">
                {links.map((l) => (
                  <figure key={l.label}>
                    <Qr url={l.url} size={150} />
                    <figcaption>{l.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Overview() {
  const t = useTranslations("overview");
  const x = useTranslations("closing");
  const companies = useTranslations("companies");
  const closingLines = x.raw("lines") as string[];
  const summaryOrder = ["toolservices", "tsmtools", "m3code"] as const;
  return (
    <div className="slide overview">
      <SlideWatermark />
      <div className="flows">
        <h2 className="title">{t("title")}</h2>
        <section className="overview-summary">
          <h3>{t("summary.title")}</h3>
          <dl>
            {summaryOrder.map((id) => (
              <div key={id} style={{ ["--c" as string]: COMPANY[id].color }}>
                <dt>{companies(`${id}.name`)} | {t(`summary.${id}.action`)}</dt>
                <dd>{t(`summary.${id}.text`)}</dd>
              </div>
            ))}
          </dl>
          <p>{t("summary.goal")}</p>
        </section>
        <h3 className="process-heading">{t("processes")}</h3>
        {COMPANY_IDS.map((id) => {
          const steps = t.raw(`flows.${id}`) as string[];
          return (
            <div
              key={id}
              className="flow"
              style={{ ["--c" as string]: COMPANY[id].color }}
            >
              <Logo c={id} />
              <ol>
                {steps.map((s, i) => (
                  <li key={s}>
                    <em>{i + 1}</em>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
      <aside className="thanks">
        <h2 className="title">{t("thanks")}</h2>
        <p className="closing-message">
          <span>{x("strengths")}</span>
          <span>{x("results")}</span>
        </p>
        <ul className="closing-lines">
          {closingLines.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </aside>
    </div>
  );
}

export function Slide({ id, onStart }: { id: string; onStart?: () => void }) {
  const n = BY_ID[id];
  switch (n.kind) {
    case "home":
      return <Welcome onStart={onStart} />;
    case "about":
      return <About />;
    case "company":
      return <Company node={n} />;
    case "module":
      return <Module node={n} />;
    case "what":
      return <What />;
    case "service":
      return <Service node={n} />;
    case "social":
      return <Social />;
    case "overview":
      return <Overview />;
  }
}

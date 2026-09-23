"use client";

import Image from "next/image";

type Badge = { readonly value: string; readonly label: string };

type Props = {
  imageSrc: string;
  imageAlt: string;
  windowTitle: string;
  badges: readonly Badge[];
  consoleLines: readonly string[];
};

export function HeroScreenshot({ imageSrc, imageAlt, windowTitle, badges, consoleLines }: Props) {
  return (
    <div className="hero-screenshot-wrap" aria-label={imageAlt}>
      <div className="hero-screenshot-topbar">
        <i />
        <i />
        <i />
        <span>{windowTitle}</span>
      </div>
      <div className="hero-screenshot-frame">
        <Image src={imageSrc} alt={imageAlt} width={1280} height={800} priority sizes="(max-width: 1080px) 100vw, 560px" />
        <div className="hero-screenshot-badges">
          {badges.map((b) => (
            <div className="hero-badge" key={b.label}>
              <strong>{b.value}</strong>
              <em>{b.label}</em>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-console">
        {consoleLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

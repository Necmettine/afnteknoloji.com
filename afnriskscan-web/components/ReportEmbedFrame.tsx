type Props = {
  src: string;
  title: string;
  openLabel: string;
  openHref: string;
};

export function ReportEmbedFrame({ src, title, openLabel, openHref }: Props) {
  return (
    <div className="report-embed-shell">
      <div className="report-embed-toolbar">
        <span>{title}</span>
        <a href={openHref} target="_blank" rel="noreferrer">
          {openLabel}
        </a>
      </div>
      <iframe className="report-embed-frame" src={src} title={title} loading="lazy" />
    </div>
  );
}

"use client";
import { useLocale } from "@/src/common/locale/LocaleProvider";
export default function Chart({ scans = [], baseline, events = [], timezone }) {
  const { t, fmt } = useLocale();
  const points = [...scans]
    .filter((x) => Number.isFinite(x.bpm) && x.takenAt)
    .sort((a, b) => new Date(a.takenAt) - new Date(b.takenAt));
  if (!points.length)
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground [&_p]:max-w-sm [&_p]:text-sm">
        {t("noData")}
      </div>
    );
  const width = 700,
    height = 235,
    pad = 38;
  const min =
      Math.floor(
        (Math.min(...points.map((p) => p.bpm), baseline?.low ?? Infinity) - 8) /
          10,
      ) * 10,
    max =
      Math.ceil(
        (Math.max(...points.map((p) => p.bpm), baseline?.high ?? -Infinity) +
          8) /
          10,
      ) * 10;
  const from = new Date(points[0].takenAt).getTime(),
    to = new Date(points.at(-1).takenAt).getTime();
  const x = (i) =>
    points.length === 1
      ? width / 2
      : pad +
        ((new Date(points[i].takenAt).getTime() - from) / (to - from || 1)) *
          (width - pad * 2);
  const y = (v) =>
    height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2);
  const eventX = (date) =>
    pad +
    ((new Date(date).getTime() - from) / (to - from || 1)) * (width - pad * 2);
  const visibleEvents = events.filter(
    (e) => new Date(e.at).getTime() >= from && new Date(e.at).getTime() <= to,
  );
  return (
    <>
      <svg
        className="block h-auto w-full"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={t("trend")}
      >
        <title>{t("trend")}</title>
        {[0, 1, 2, 3].map((i) => {
          const v = min + ((max - min) * i) / 3;
          return (
            <g key={i}>
              <line
                x1={pad}
                x2={width - pad}
                y1={y(v)}
                y2={y(v)}
                stroke="#e8ecdf"
                strokeDasharray="3 5"
              />
              <text
                x="5"
                y={y(v) + 4}
                className="fill-muted-foreground text-[14px]"
              >
                {Math.round(v)}
              </text>
            </g>
          );
        })}
        {baseline && (
          <rect
            x={pad}
            y={y(baseline.high)}
            width={width - 2 * pad}
            height={y(baseline.low) - y(baseline.high)}
            fill="#dfe9d6"
            opacity=".65"
          />
        )}
        <polyline
          points={points.map((p, i) => `${x(i)},${y(p.bpm)}`).join(" ")}
          fill="none"
          stroke="#587d46"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {visibleEvents.map((e) => (
          <g key={e.id}>
            {e.type === "doseChanged" ? (
              <line
                x1={eventX(e.at)}
                x2={eventX(e.at)}
                y1={pad}
                y2={height - pad}
                stroke="#b79b67"
                strokeDasharray="4 4"
              >
                <title>
                  {t("doseChanged")} · {e.name}
                </title>
              </line>
            ) : (
              <circle
                cx={eventX(e.at)}
                cy={height - 22}
                r="3"
                fill={e.status === "taken" ? "#91aa7b" : "#be8b75"}
              >
                <title>
                  {t(e.status)} · {e.name} ·{" "}
                  {fmt(e.at, {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: timezone,
                  })}
                </title>
              </circle>
            )}
          </g>
        ))}
        {points.map((p, i) => (
          <g key={p.id}>
            {!events.length && p.doseChanged && (
              <line
                x1={x(i)}
                x2={x(i)}
                y1={pad}
                y2={height - pad}
                stroke="#b79b67"
                strokeDasharray="4 4"
              />
            )}
            <circle
              cx={x(i)}
              cy={y(p.bpm)}
              r={p.flag === "critical" ? 5 : 3.5}
              fill={
                p.flag === "critical"
                  ? "#ae6850"
                  : p.atRest
                    ? "#6b8e53"
                    : "#c8ceb9"
              }
            >
              <title>
                {fmt(p.takenAt, { timeZone: timezone })} · {p.bpm} BPM ·{" "}
                {t(p.flag)}
              </title>
            </circle>
            {!events.length && p.intake && (
              <circle
                cx={x(i)}
                cy={height - 22}
                r="3"
                fill={p.intake === "taken" ? "#91aa7b" : "#be8b75"}
              />
            )}
            {(i === 0 ||
              i === points.length - 1 ||
              i === Math.floor(points.length / 2)) && (
              <text
                x={x(i)}
                y={height - 3}
                textAnchor="middle"
                className="fill-muted-foreground text-[14px]"
              >
                {fmt(p.takenAt, { timeZone: timezone })}
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground [&_span]:flex [&_span]:items-center [&_span]:gap-2 [&_i]:block [&_i]:h-2 [&_i]:w-4 [&_i]:rounded-sm [&_i]:bg-secondary">
        <span>
          <i />
          {t("usual")}
        </span>
        <span>
          <i className="!size-2 !rounded-full !bg-primary/70" />
          {t("taken")} / {t("skipped")}
        </span>
        <span>
          <i className="!w-px !bg-amber-700" />
          {t("doseChanged")}
        </span>
      </div>
    </>
  );
}

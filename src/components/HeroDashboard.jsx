import { ChevronDown, ChevronUp, MoreVertical } from "lucide-react";
import AvatarGroup from "./AvatarGroup";
import transactionsChart from "../assets/transactions-chart.png";
import worldMapSvg from "../assets/world-map.svg";

const PERFORMANCE_BARS = [
  { label: "Apr", total: 38, fill: 78, active: false },
  { label: "May", total: 70, fill: 74, active: false },
  { label: "Jun", total: 28, fill: 62, active: false },
  { label: "Jul", total: 42, fill: 76, active: false },
  { label: "Aug", total: 86, fill: 80, active: true },
  { label: "Sep", total: 63, fill: 79, active: false },
  { label: "Oct", total: 34, fill: 64, active: false },
  { label: "Nov", total: 60, fill: 76, active: false },
  { label: "Dec", total: 42, fill: 76, active: false },
];

const CUSTOMERS = [
  {
    name: "Adrian Voss",
    email: "adrian.voss@mail.com",
    avatar:
      "/images/A1DF6ht23pYXDCDL0Nnx0FMUM.png",
    faded: false,
  },
  {
    name: "Kieran Holt",
    email: "kieran.holt@mail.com",
    avatar:
      "/images/yuciOPKTkbm8yw4kfBRCL1r8w.png",
    faded: false,
  },
  {
    name: "Malik Arden",
    email: "malik.arden@mail.com",
    avatar:
      "/images/C7t5A4JkTsB9Ue79cYzZZRIGStw.png",
    faded: false,
  },
  {
    name: "Darius Flint",
    email: "darius.flint@mail.com",
    avatar:
      "/images/SRwP50rfdIRzizcw90dWk8Z93ho.png",
    faded: true,
  },
];

export default function HeroDashboard() {
  return (
    <div className="dashboard-frame">
      {/* Topbar */}
      <div className="dashboard-topbar">
        <div className="dashboard-topbar-left">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            style={{ color: "var(--text-subtle)" }}
          >
            <path
              d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>Dashboard</span>
        </div>
        <div className="dashboard-topbar-right">
          <div className="dashboard-avatar-pill">
            <AvatarGroup size={26} />
            <span>+3</span>
          </div>
          <div className="dashboard-add-btn">
            <svg
              width="16"
              height="16"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2.25"
                y="2.25"
                width="5.25"
                height="5.25"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="2.25"
                y="10.5"
                width="5.25"
                height="5.25"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="10.5"
                y="10.5"
                width="5.25"
                height="5.25"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M13.125 2.25V7.5M10.5 4.875H15.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Add</span>
          </div>
        </div>
      </div>

      <div className="dashboard-body">
        <div className="dashboard-5-grid">
          <div className="dash-card dash-card-wide" style={{ paddingBottom: 40 }}>
            <div className="dash-card-header">
              <span className="dash-card-title">Sales performance</span>
              <span className="dash-select-pill">
                <span>Monthly</span>
                <ChevronDown size={13} />
              </span>
            </div>

            <div className="bar-chart-wrap" style={{ height: 244 }}>
              <div className="bar-y-axis" style={{ paddingBottom: 0 }}>
                <span>80K</span>
                <span>50K</span>
                <span>40K</span>
                <span>20K</span>
                <span>10K</span>
                <span>0</span>
              </div>
              <div className="bar-columns bar-columns-9">
                {PERFORMANCE_BARS.map((bar, idx) => (
                  <div className="bar-col" key={bar.label}>
                    <div className="bar-col-track">
                      <div
                        className={`bar-pill ${bar.active ? "active" : ""}`}
                        style={{
                          height: `${bar.total}%`,
                          "--bar-delay": `${0.82 + idx * 0.08}s`,
                        }}
                      >
                        <div
                          className={`bar-fill ${bar.active ? "active" : ""}`}
                          style={{ height: "100%" }}
                        >
                          {bar.active && <span className="bar-active-dot" />}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-header" style={{ marginBottom: 8 }}>
              <span className="dash-card-title">Sales overview</span>
              <span className="dash-icon-btn">
                <MoreVertical size={15} color="var(--text-muted)" />
              </span>
            </div>

            <div className="gauge-wrap">
              <svg viewBox="0 0 320 176" width="310" height="170">
                {Array.from({ length: 23 }).map((_, idx) => {
                  const angle = -183 + (idx / 22) * 186;
                  let color = null;
                  if (idx < 8) color = "#e3652a";
                  else if (idx < 19) color = "#f5a782";
                  const yTop = -145;
                  const yBot = -99;
                  const wTop = 9.7;
                  const wBot = 6.7;
                  const rTop = 6.5;
                  const rBot = 4.5;
                  const d = `M ${-wTop + rTop} ${yTop} L ${wTop - rTop} ${yTop} Q ${wTop} ${yTop} ${wTop - 0.3} ${yTop + rTop} L ${wBot + 0.3} ${yBot - rBot} Q ${wBot} ${yBot} ${wBot - rBot} ${yBot} L ${-wBot + rBot} ${yBot} Q ${-wBot} ${yBot} ${-wBot - 0.3} ${yBot - rBot} L ${-wTop + 0.3} ${yTop + rTop} Q ${-wTop} ${yTop} ${-wTop + rTop} ${yTop} Z`;
                  const xform = `translate(160 148) rotate(${angle + 90})`;
                  return (
                    <g key={idx}>
                      <path
                        d={d}
                        fill="#ebe7e4"
                        transform={xform}
                        className="gauge-seg-base"
                        style={{ "--seg-base-delay": `${0.82 + idx * 0.015}s` }}
                      />
                      {color && (
                        <path
                          d={d}
                          fill={color}
                          transform={xform}
                          className="gauge-seg-color"
                          style={{ "--seg-color-delay": `${1.25 + idx * 0.045}s` }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
              <div className="gauge-center-text" style={{ marginTop: -76 }}>
                <div className="gauge-value">60.2%</div>
                <div className="gauge-label">Sales growth</div>
              </div>
            </div>

            <div className="dash-mini-stats">
              <div className="dash-mini-stat">
                <span className="dash-mini-label">Number of sales</span>
                <div className="dash-mini-row">
                  <span className="dash-mini-val">2,460</span>
                  <span className="dash-delta-pill accent">
                    <ChevronUp size={12} strokeWidth={2.5} />
                    <span>15%</span>
                  </span>
                </div>
              </div>
              <div className="dash-mini-stat">
                <span className="dash-mini-label">Total revenue</span>
                <div className="dash-mini-row">
                  <span className="dash-mini-val">$45.3k</span>
                  <span className="dash-delta-pill">
                    <ChevronUp size={12} strokeWidth={2.5} />
                    <span>4.5%</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Customers */}
          <div className="dash-card">
            <div className="dash-card-header" style={{ marginBottom: 18 }}>
              <div>
                <div className="dash-card-title" style={{ fontWeight: 500 }}>
                  Customers
                </div>
                <div style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 2 }}>
                  40+ Customers Today
                </div>
              </div>
              <span className="dash-select-pill" style={{ color: "var(--text-secondary)" }}>
                <span>Day</span>
                <ChevronDown size={13} />
              </span>
            </div>

            <div className="dash-customer-list">
              {CUSTOMERS.map((c) => (
                <div
                  key={c.email}
                  className="dash-customer-row"
                >
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="dash-customer-avatar"
                  />
                  <div>
                    <div className="dash-customer-name">{c.name}</div>
                    <div className="dash-customer-email">{c.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="dash-card">
            <div
              className="dash-card-header"
              style={{ marginBottom: 14, alignItems: "flex-start" }}
            >
              <div>
                <div className="dash-card-title" style={{ fontWeight: 400 }}>
                  Transactions
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontSize: 28,
                    fontWeight: 500,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.025em",
                    marginTop: 4,
                  }}
                >
                  $686,900
                </div>
              </div>
              <span className="dash-icon-btn">
                <MoreVertical size={16} color="var(--text-muted)" />
              </span>
            </div>

            <div className="tx-chart-wrap">
              <div className="bar-y-axis" style={{ height: 196, paddingBottom: 24 }}>
                <span>80K</span>
                <span>60K</span>
                <span>40K</span>
                <span>20K</span>
                <span>0</span>
              </div>
              <div style={{ flex: 1, position: "relative" }}>
                <div className="tx-grid-bg">
                  <img
                    src={transactionsChart}
                    alt="Transactions trend"
                    style={{
                      width: "100%",
                      height: 170,
                      objectFit: "fill",
                      display: "block",
                    }}
                  />
                </div>
                <div className="tx-x-axis">
                  <span>Sat 12</span>
                  <span>Sun 16</span>
                  <span>Mon 26</span>
                  <span>Tue</span>
                  <span>Wed 30</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sales location */}
          <div className="dash-card" style={{ display: "flex", flexDirection: "column" }}>
            <div className="dash-card-header" style={{ marginBottom: 8 }}>
              <span className="dash-card-title" style={{ fontWeight: 400 }}>
                Sales location
              </span>
              <span className="dash-icon-btn">
                <MoreVertical size={16} color="var(--text-muted)" />
              </span>
            </div>

            <div className="map-preview-wrap" style={{ position: "relative" }}>
              <img
                src={worldMapSvg}
                alt="Global sales map"
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: 185,
                  display: "block",
                }}
              />
              <svg
                viewBox="0 0 320 185"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
              >
                {[
                  { x: 84, y: 42, s: 0.72 },
                  { x: 92, y: 140, s: 0.88 },
                  { x: 204, y: 98, s: 1.1 },
                  { x: 274, y: 46, s: 0.74 },
                  { x: 280, y: 152, s: 0.74 },
                ].map((pin, idx) => (
                  <g key={idx} transform={`translate(${pin.x}, ${pin.y}) scale(${pin.s})`}>
                    <ellipse cx="0" cy="11" rx="8" ry="3.2" fill="#f7dfd3" />
                    <path
                      d="M0 -18 C-6.5 -18 -11 -13.2 -11 -7.2 C-11 -0.5 0 10 0 10 C0 10 11 -0.5 11 -7.2 C11 -13.2 6.5 -18 0 -18 Z"
                      fill="#e3652a"
                    />
                    <circle cx="0" cy="-7.5" r="3.8" fill="#ffffff" />
                  </g>
                ))}
              </svg>
            </div>

            <div className="location-pills">
              <span className="location-pill">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <clipPath id="usFlagClip">
                    <circle cx="12" cy="12" r="11" />
                  </clipPath>
                  <g clipPath="url(#usFlagClip)">
                    <rect width="24" height="24" fill="#ffffff" />
                    <rect y="0" width="24" height="2.4" fill="#d92d20" />
                    <rect y="4.8" width="24" height="2.4" fill="#d92d20" />
                    <rect y="9.6" width="24" height="2.4" fill="#d92d20" />
                    <rect y="14.4" width="24" height="2.4" fill="#d92d20" />
                    <rect y="19.2" width="24" height="2.4" fill="#d92d20" />
                    <rect width="12" height="12" fill="#1d4ed8" />
                    <circle cx="3.5" cy="3.5" r="0.8" fill="#ffffff" />
                    <circle cx="7.5" cy="3.5" r="0.8" fill="#ffffff" />
                    <circle cx="5.5" cy="6" r="0.8" fill="#ffffff" />
                    <circle cx="3.5" cy="8.5" r="0.8" fill="#ffffff" />
                    <circle cx="7.5" cy="8.5" r="0.8" fill="#ffffff" />
                  </g>
                </svg>
                <span>USA (4.2k)</span>
              </span>
              <span className="location-pill">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#dc2626" />
                  <polygon
                    points="7.5,6.5 8.4,9.2 11.2,9.2 8.9,10.8 9.8,13.5 7.5,11.9 5.2,13.5 6.1,10.8 3.8,9.2 6.6,9.2"
                    fill="#facc15"
                  />
                  <circle cx="12.8" cy="6.2" r="0.9" fill="#facc15" />
                  <circle cx="14.2" cy="8.2" r="0.9" fill="#facc15" />
                  <circle cx="14.0" cy="10.8" r="0.9" fill="#facc15" />
                  <circle cx="12.5" cy="12.6" r="0.9" fill="#facc15" />
                </svg>
                <span>China (3.6k)</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

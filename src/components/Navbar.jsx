import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import RollingText from "./RollingText";

export function BrandLogo() {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="brand-logo"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect width="32" height="32" rx="9" fill="#E3652A" />
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="8.5"
          stroke="url(#skyrocket_logo_grad)"
        />
        <g clipPath="url(#skyrocket_logo_clip)">
          <path
            d="M5.33301 20.9667L7.46915 17.5H11.0118C13.3362 17.5 15.3016 19.1078 15.6088 21.2606L15.9997 24H11.362L10.6935 22.5425C10.255 21.5865 9.24897 20.9667 8.13585 20.9667H5.33301Z"
            fill="white"
          />
          <path
            d="M26.6667 20.9667L24.5305 17.5H20.9879C18.6635 17.5 16.6981 19.1078 16.3909 21.2606L16 24H20.6377L21.3062 22.5425C21.7447 21.5865 22.7507 20.9667 23.8638 20.9667H26.6667Z"
            fill="white"
          />
          <path
            d="M7.46875 17.5003L14.1442 6.66699H15.9993L15.8152 10.7941C15.6565 14.3546 12.6349 17.2228 8.82727 17.4274L7.46875 17.5003Z"
            fill="white"
          />
          <path
            d="M24.5305 17.5003L17.8551 6.66699H16L16.184 10.7941C16.3428 14.3546 19.3644 17.2228 23.172 17.4274L24.5305 17.5003Z"
            fill="white"
          />
        </g>
        <defs>
          <linearGradient
            id="skyrocket_logo_grad"
            x1="27.9645"
            y1="1.39719e-06"
            x2="4.0355"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#EB6221" />
            <stop offset="1" stopColor="#FAA249" />
          </linearGradient>
          <clipPath id="skyrocket_logo_clip">
            <rect
              width="21.3333"
              height="17.3333"
              fill="white"
              transform="translate(5.33301 6.66699)"
            />
          </clipPath>
        </defs>
      </svg>
      <span>Skyrocket</span>
    </a>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 861px)");
    const handleChange = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const preventAnchorJump = (e) => {
    e.preventDefault();
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <BrandLogo />

        <nav className="nav-links" aria-label="Main navigation">
          <a
            href="#"
            onClick={preventAnchorJump}
            className="nav-link rolling-trigger"
          >
            <RollingText>About</RollingText>
          </a>

          <a
            href="#"
            onClick={preventAnchorJump}
            className="nav-link rolling-trigger"
          >
            <RollingText>Pages</RollingText>
          </a>

          <a
            href="#"
            onClick={preventAnchorJump}
            className="nav-link rolling-trigger"
          >
            <RollingText>Features</RollingText>
          </a>
          <a
            href="#"
            onClick={preventAnchorJump}
            className="nav-link rolling-trigger"
          >
            <RollingText>Career</RollingText>
          </a>
          <a
            href="#"
            onClick={preventAnchorJump}
            className="nav-link rolling-trigger"
          >
            <RollingText>Blog</RollingText>
          </a>
        </nav>

        <div className="nav-actions">
          <a
            href="#"
            onClick={preventAnchorJump}
            className="btn-light rolling-trigger"
          >
            <RollingText>Get Started</RollingText>
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-drawer ${mobileOpen ? "open" : ""}`}
        onClick={closeMenus}
      >
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          About
        </a>
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          Features
        </a>
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          Career
        </a>
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          Blog
        </a>
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          Blog details
        </a>
        <a href="#" onClick={preventAnchorJump} className="nav-link">
          404
        </a>
        <a
          href="#"
          onClick={preventAnchorJump}
          className="btn-light"
          style={{ width: "100%", marginTop: 6, padding: "14px 20px" }}
        >
          Get Started
        </a>
      </div>
    </header>
  );
}

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Star } from "lucide-react";
import HeroDashboard from "../components/HeroDashboard";
import AvatarGroup from "../components/AvatarGroup";
import RollingText from "../components/RollingText";
import ScrollReveal from "../components/ScrollReveal";
import { PARTNER_LOGOS } from "../data/partnerLogos";

const FASTER_SALES_CARDS = [
  {
    icon: "/images/z3BiruBDHJ3aoVNZOh3571fDx0.svg",
    title: "Prioritize high-values",
    desc: "Skyroket’s AI scores and ranks leads based on conversion potential, so you focus on prospects ready to buy, saving hours.",
  },
  {
    icon: "/images/u8oJELBE3wn13TOYua7eqcXx0I.svg",
    title: "Craft personalized emails",
    desc: "Skyroket’s AI generates tailored cold emails in seconds, boosting response rates and cutting outreach time.",
  },
  {
    icon: "/images/rYJCcFpp16NGvRBOD70OiLY.svg",
    title: "Sync with hubSpot & salesforce",
    desc: "SkyLead integrates effortlessly with your CRM, streamlining workflows and keeping and your pipeline organized.",
  },
  {
    icon: "/images/4TDj5QzZ9treX7gaJKWZsJMguiM.svg",
    title: "Never miss a follow-up",
    desc: "SkyLead automates follow-up emails to ensure timely engagement with prospects and help close deals faster.",
  },
  {
    icon: "/images/ev9N6Se7mxt7b8Q6iWNRBmjG54.png",
    title: "Smart meeting scheduler",
    desc: "AI finds the best meeting times for both you and your prospects, eliminating back-and-forth emails and speeding up deal closures.",
  },
  {
    icon: "/images/bgKOciVgO3PxZVZOiLetBJi7boU.png",
    title: "Real-time Insights",
    desc: "Get instant data on prospect engagement know who opened, clicked, or replied, so your sales team can strike while the interest is hot.",
  },
  {
    icon: "/images/yXJB5mwEDClfLb7C4ORAs2WecQ.png",
    title: "Seamless multi-channel outreach",
    desc: "Expand beyond email with AI-powered outreach across LinkedIn, SMS, and more all managed in one unified platform.",
  },
];

export default function HomePage() {
  const carouselRef = useRef(null);

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-line-wrap" aria-hidden="true">
          <svg
            className="hero-line hero-line-5"
            viewBox="-1 -1 927 927"
            fill="none"
          >
            <path
              d="M924.918 592.36L623.375 592.36C601.283 592.36 583.375 574.452 583.375 552.36L583.374 372.558C583.374 350.466 565.466 332.558 543.374 332.558L-0.000110281 332.558"
              stroke="#EAE4E1"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </svg>
          <svg
            className="hero-line hero-line-4"
            viewBox="-1 -1 927 927"
            fill="none"
          >
            <path
              d="M0 592.36L301.543 592.36C323.634 592.36 341.543 574.452 341.543 552.36L341.543 372.558C341.543 350.466 359.452 332.558 381.543 332.558L924.918 332.558"
              stroke="#EAE4E1"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </svg>
          <svg
            className="hero-line hero-line-3"
            viewBox="-1 -1 186 208"
            fill="none"
          >
            <path
              d="M183.5 0H8C3.58172 0 0 3.58172 0 8V106.141C0 111.812 5.73758 115.683 10.9961 113.559L104.504 75.7907C109.762 73.6668 115.5 77.5373 115.5 83.2085V197.5C115.5 201.918 119.082 205.5 123.5 205.5H172.5"
              stroke="#EAE4E1"
              strokeDasharray="3 3"
            />
          </svg>
          <svg
            className="hero-line hero-line-2"
            viewBox="-1 -1 473 473"
            fill="none"
          >
            <path
              d="M470.49 169.843L242.946 169.843C229.692 169.843 218.947 180.588 218.946 193.843L218.946 276.646C218.946 289.901 208.201 300.646 194.946 300.646L0 300.646"
              stroke="#EAE4E1"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </svg>
          <svg
            className="hero-line hero-line-1"
            viewBox="-1 -1 734 635"
            fill="none"
          >
            <path
              d="M731.5 0V52.5C731.5 56.9183 727.918 60.5 723.5 60.5H397.5C393.082 60.5 389.5 64.0817 389.5 68.5V210.5C389.5 214.918 393.082 218.5 397.5 218.5H454C458.418 218.5 462 222.082 462 226.5V260C462 264.418 458.418 268 454 268H307.25M0 242.5H107.5C111.918 242.5 115.5 246.082 115.5 250.5V260C115.5 264.418 119.082 268 123.5 268H307.25M307.25 268V632.5"
              stroke="#EAE4E1"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </svg>
        </div>

        <div className="container hero-inner">
          <div className="reviews-pill hero-appear hero-appear-1">
            <AvatarGroup size={29} />
            <span className="reviews-divider" />
            <span>2.4k+ Reviews</span>
            <span className="reviews-divider" />
            <span className="reviews-score">
              <span>5.0</span>
              <span className="reviews-stars" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#f59e0b" stroke="#f59e0b" />
                ))}
              </span>
            </span>
          </div>

          <h1 className="hero-title hero-appear hero-appear-2">
            AI Sales &amp; Lead Generation
            <span className="hero-title-accent">With AI Agents</span>
          </h1>

          <p className="hero-subtitle hero-appear hero-appear-3">
            Close more deals with Skyrocket’s automated lead scoring, AI-powered
            outreach, and seamless CRM integration.
          </p>

          <div className="hero-cta-wrap hero-appear hero-appear-4">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="btn-dark rolling-trigger"
            >
              <RollingText>Get 14 days free trial</RollingText>
              <ChevronRight size={16} />
            </a>
            <span className="hero-note">No Credit Card Required 🔓</span>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="hero-appear hero-appear-5" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <HeroDashboard />
          </div>
        </div>
      </section>

      {/* TRUSTED LOGOS */}
      <section className="trusted-section">
        <div className="container">
          <ScrollReveal y={16}>
            <p className="trusted-text">Trusted by 2,500+ business, globally</p>
          </ScrollReveal>
          <ScrollReveal y={20} delay={120}>
            <div className="trusted-marquee">
              <div className="trusted-track">
                {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                  <div
                    key={`${logo.name}-${idx}`}
                    className="trusted-logo-item"
                    aria-label={logo.name}
                    dangerouslySetInnerHTML={{ __html: logo.svg }}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FASTER SALES */}
      <section className="faster-sales-section">
        <div className="container">
          <div className="faster-sales-header">
            <div className="faster-sales-heading-col">
              <ScrollReveal y={16}>
                <span className="faster-sales-pill">FASTER SALES</span>
              </ScrollReveal>
              <ScrollReveal y={24} delay={80}>
                <h2 className="faster-sales-title">
                  Prospect to customer,
                  <br />
                  faster than ever!
                </h2>
              </ScrollReveal>
              <ScrollReveal y={16} delay={160}>
                <p className="faster-sales-subtitle">
                  Stop losing time on slow, outdated lead processes. Our AI-powered
                  system finds, nurtures converts your best prospects so your
                  sales team can close more deals in less time
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal y={16} delay={200}>
              <div className="faster-sales-arrows">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Previous"
                  onClick={() => scrollCarousel(-1)}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Next"
                  onClick={() => scrollCarousel(1)}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal y={28} delay={120}>
            <div className="faster-sales-carousel" ref={carouselRef}>
              {FASTER_SALES_CARDS.map((card) => (
                <div className="faster-sales-card" key={card.title}>
                  <div className="faster-sales-icon">
                    <img src={card.icon} alt={card.title} />
                  </div>
                  <h3 className="faster-sales-card-title">{card.title}</h3>
                  <p className="faster-sales-card-desc">{card.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

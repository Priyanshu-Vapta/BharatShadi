const YoutubeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon
      points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FOOTER_LINKS = {
  Product: ["New Arrivals", "Best Selling", "Home Decor", "Kitchen Set"],
  Services: ["Catalog", "Blog", "FaQ", "Pricing"],
  "Follow Us": ["Facebook", "Instagram", "Twitter"],
};

export default function Footer() {
  return (
    <footer>
      {/* ── Upper white section ── */}
      <div
        className="bg-[#F9F8F8] relative overflow-hidden"
        style={{ padding: "48px 0 40px" }}
      >
        {/* Watermark "@" SVG in background right */}
        <img
          src="/Vector.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "10%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "320px",

            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="flex flex-col md:flex-row md:justify-between gap-10">
            {/* ── Left: Logo + tagline ── */}
            <div className="md:max-w-[260px]">
              <a
                href="#"
                className="inline-block text-xl font-bold tracking-tight mb-4"
              >
                <span style={{ color: "#151411" }}>Bharat</span>
                <span style={{ color: "#E31E52" }}>shaadi</span>
              </a>
              <p
                style={{
                  fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  fontSize: "14px",
                  lineHeight: "170%",
                  color: "rgba(21, 20, 17, 0.65)",
                }}
              >
                Lalasia Is Digital Agency That Help You Make Better Experience
                Iaculis Cras In.
              </p>
            </div>

            {/* ── Right: Link columns ── */}
            <div className="flex flex-wrap gap-10 md:gap-16">
              {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
                <div key={heading}>
                  <h4
                    style={{
                      fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "rgba(21, 20, 17, 1)",
                      marginBottom: "16px",
                    }}
                  >
                    {heading}
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          style={{
                            fontFamily:
                              "'Gilroy-Regular', 'Nunito', sans-serif",
                            fontSize: "14px",
                            fontWeight: 400,
                            color: "rgba(21, 20, 17, 0.7)",
                            textDecoration: "none",
                            transition: "color 0.2s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = "#E31E52")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color =
                              "rgba(21, 20, 17, 0.7)")
                          }
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom dark bar ── */}
      <div style={{ background: "#1e2235" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex items-center justify-between"
            style={{ height: "52px" }}
          >
            {/* Copyright */}
            <p
              style={{
                fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                fontSize: "13px",
                color: "rgba(255,255,255,0.65)",
                margin: 0,
              }}
            >
              All rights reserved by Bharatshaadi© 2026
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {[
                { Icon: YoutubeIcon, href: "#" },
                { Icon: InstagramIcon, href: "#" },
                { Icon: LinkedinIcon, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    transition: "color 0.2s",
                    display: "flex",
                    alignItems: "center",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#E31E52")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.7)")
                  }
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

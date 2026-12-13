const socialLinks = [
  {
    name: "Facebook",
    href: "",
    color: "#1877F2",
    path: "M14 8h3V4h-3c-4 0-6 2-6 6v2H5v4h3v8h4v-8h4l1-4h-5v-2c0-1.5.5-2 2-2Z",
  },
  {
    name: "X",
    href: "",
    color: "#000000",
    path: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l8.2-9.4L2.8 2h6.5l4.4 6.7L18.9 2ZM17.8 20h1.8L8.2 4H6.3l11.5 16Z",
  },
  {
    name: "Instagram",
    href: "",
    color: "linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z",
  },
  {
    name: "LinkedIn",
    href: "",
    color: "#0A66C2",
    path: "M4.8 3a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6ZM3 9h4v12H3V9Zm7 0h4v1.7c.7-1.2 2-2 3.8-2 3.7 0 4.2 2.5 4.2 5.7V21h-4v-5.9c0-1.6-.2-3-2-3s-2 1.5-2 3V21h-4V9Z",
  },
  {
    name: "YouTube",
    href: "",
    color: "#FF0000",
    path: "M23 7a3 3 0 0 0-2-2c-2-.5-9-.5-9-.5S5 4.5 3 5a3 3 0 0 0-2 2c-.5 2-.5 5-.5 5s0 3 .5 5a3 3 0 0 0 2 2c2 .5 9 .5 9 .5s7 0 9-.5a3 3 0 0 0 2-2c.5-2 .5-5 .5-5s0-3-.5-5ZM10 8.5l6 3.5-6 3.5v-7Z",
  },
];

export default function FooterSocialLinks() {
  return (
    <div className="mt-7">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#FFD050]">
        Follow Us On:
      </h2>

      <div className="flex flex-wrap items-center gap-3">
        {socialLinks.map((social) => {
          const icon = (
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={social.path} />
            </svg>
          );

          const className =
            "inline-flex h-10 w-10 shrink-0 items-center " +
            "justify-center rounded-full text-white shadow-sm " +
            "motion-safe:transition-transform motion-safe:duration-300";

          return social.href ? (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${social.name}`}
              title={social.name}
              style={{ background: social.color }}
              className={`${className} motion-safe:hover:-translate-y-1 motion-safe:hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD050]`}
            >
              {icon}
            </a>
          ) : (
            <span
              key={social.name}
              title={`${social.name} — link coming soon`}
              aria-label={`${social.name} — link coming soon`}
              role="img"
              style={{ background: social.color }}
              className={className}
            >
              {icon}
            </span>
          );
        })}
      </div>
    </div>
  );
}

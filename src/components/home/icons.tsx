type IconName = "arrow" | "bolt" | "phone" | "shield" | "van" | "wallet";

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "arrow":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </svg>
      );
    case "bolt":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      );
    case "phone":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.61a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.56 6.56l1.27-1.27a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.61.62A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case "shield":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M12 3 5 6v6c0 4.5 2.9 7.9 7 9 4.1-1.1 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.7-4.3" />
        </svg>
      );
    case "van":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M3 7h10v8H3z" />
          <path d="M13 10h3l3 3v2h-6z" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
    case "wallet":
      return (
        <svg aria-hidden="true" {...common}>
          <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 16.5v-9Z" />
          <path d="M3 8h16" />
          <path d="M16 13h3" />
        </svg>
      );
  }
}

interface IconProps {
  className?: string
  "aria-hidden"?: boolean
}

function baseProps(className = "w-4 h-4", ariaHidden = true) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    className,
    "aria-hidden": ariaHidden,
  }
}

export function IconArrowUpRight({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  )
}

export function IconArrowDownRight({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M7 7l10 10" />
      <path d="M17 9v8H9" />
    </svg>
  )
}

export function IconArrowLeft({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  )
}

export function IconArrowRight({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconArrowUp({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </svg>
  )
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4.5 12.5l5 5 10-10.5" />
    </svg>
  )
}

export function IconClose({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  )
}

export function IconMenu({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4 8h16" />
      <path d="M4 16h11" />
    </svg>
  )
}

export function IconSearch({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15.2 15.2L20 20" />
    </svg>
  )
}

export function IconPlus({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

export function IconMinus({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M5 12h14" />
    </svg>
  )
}

export function IconCopy({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <rect x="8.5" y="8.5" width="11" height="11" />
      <path d="M15.5 8.5V4.5h-11v11h4" />
    </svg>
  )
}

export function IconMail({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <rect x="3.5" y="5.5" width="17" height="13" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  )
}

export function IconPhone({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <rect x="7" y="3.5" width="10" height="17" rx="1" />
      <path d="M10.5 17.5h3" />
    </svg>
  )
}

export function IconPin({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 20.5s6.5-6 6.5-10.5a6.5 6.5 0 10-13 0c0 4.5 6.5 10.5 6.5 10.5z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  )
}

export function IconMonitor({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <rect x="3" y="4.5" width="18" height="12" />
      <path d="M8.5 20h7" />
      <path d="M12 16.5V20" />
    </svg>
  )
}

export function IconSmartphone({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <rect x="6.5" y="3.5" width="11" height="17" rx="1.5" />
      <path d="M10 17.5h4" />
    </svg>
  )
}

export function IconLayers({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 4L3.5 8.5 12 13l8.5-4.5L12 4z" />
      <path d="M3.5 12.5L12 17l8.5-4.5" />
      <path d="M3.5 16.5L12 21l8.5-4.5" />
    </svg>
  )
}

export function IconCompass({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </svg>
  )
}

export function IconDocument({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M6 3.5h8.5L18.5 7.5v13H6v-17z" />
      <path d="M14 3.5v4.5h4.5" />
      <path d="M9 12.5h6M9 16h4" />
    </svg>
  )
}

export function IconSpeed({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4.5 16.5a8.5 8.5 0 1115 0" />
      <path d="M12 13.5l4-4" />
      <circle cx="12" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconEye({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  )
}

export function IconShield({ className }: IconProps) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3.5l7.5 3v5.5c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6.5l7.5-3z" />
      <path d="M8.8 12.2l2.3 2.3 4.2-4.5" />
    </svg>
  )
}

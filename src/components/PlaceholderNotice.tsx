type PlaceholderNoticeProps = {
  label: string
  children: React.ReactNode
}

export function PlaceholderNotice({ label, children }: PlaceholderNoticeProps) {
  return (
    <aside className="placeholder-notice" aria-label={label}>
      <span className="placeholder-notice__label">{label}</span>
      <p>{children}</p>
    </aside>
  )
}

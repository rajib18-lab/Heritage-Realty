/**
 * Consistent heading block for page sections:
 * optional eyebrow label, heading, and optional supporting text.
 * Keeps typography hierarchy consistent across the site (CLAUDE.md section 4).
 */
function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-meta font-semibold uppercase tracking-wide text-gold">
          {eyebrow}
        </span>
      )}
      <h2 className="text-h2 text-charcoal mt-2">{title}</h2>
      {description && (
        <p className="text-body text-text-gray mt-3">{description}</p>
      )}
    </div>
  )
}

export default SectionHeading

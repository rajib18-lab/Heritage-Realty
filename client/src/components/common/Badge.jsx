const TONE_STYLES = {
  neutral: 'bg-white text-charcoal shadow-sm',
  gold: 'bg-white text-gold border border-gold/30 shadow-sm',
  success: 'bg-whatsapp/10 text-whatsapp',
  outline: 'bg-transparent text-charcoal border border-border-gray',
}

/**
 * Small status/label pill. Used for things like "Available",
 * "Featured", "For Rent" on property cards and details pages.
 */
function Badge({ children, tone = 'neutral', className = '' }) {
  const classes = [
    'inline-flex items-center rounded-sm px-3 py-1 text-meta font-medium',
    TONE_STYLES[tone],
    className,
  ].join(' ')

  return <span className={classes}>{children}</span>
}

export default Badge

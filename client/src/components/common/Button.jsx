const VARIANT_STYLES = {
  primary:
    'bg-charcoal text-white hover:bg-charcoal/90 border border-charcoal',
  secondary:
    'bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-white',
  gold:
    'bg-gold text-white hover:bg-gold/90 border border-gold',
}

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base',
}

/**
 * Reusable button. Use `as="a"` + `href` to render as a link
 * (e.g. for WhatsApp/tel links) while keeping the same styling.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  className = '',
  ...props
}) {
  const Component = as
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-sm font-medium',
    'transition-colors duration-200 ease-out',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  ].join(' ')

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}

export default Button

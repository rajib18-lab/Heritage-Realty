// Formats property prices for display, Indian numbering style.
// Sale prices show as a flat amount; rent prices show per month.

export function formatPrice(property) {
  const { price, listingType } = property
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)

  return listingType === 'rent' ? `${formatted}/mo` : formatted
}

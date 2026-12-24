import WhatsAppButton from '../common/WhatsAppButton.jsx'

function FloatingWhatsApp() {
  return (
    <div className="fixed z-30 right-4 bottom-4 sm:right-6 sm:bottom-6">
      <WhatsAppButton
        label="Chat with Heritage Realty on WhatsApp"
        size="md"
        iconOnly
        className="min-h-14 min-w-14 rounded-full shadow-lg"
      />
    </div>
  )
}

export default FloatingWhatsApp

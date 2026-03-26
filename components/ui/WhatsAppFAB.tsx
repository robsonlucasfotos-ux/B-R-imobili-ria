import { MessageCircle } from 'lucide-react'
import Link from 'next/link'

export function WhatsAppFAB() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link 
        href="https://wa.me/55000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </Link>
    </div>
  )
}

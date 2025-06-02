"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, CheckCircle } from "lucide-react"

interface FormData {
  fullName: string
  email: string
  phone: string
  subject: string
  message: string
}

interface CommunicationSelectorProps {
  isOpen: boolean
  onClose: () => void
  formData: FormData
}

export function CommunicationSelector({ isOpen, onClose, formData }: CommunicationSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleWhatsApp = () => {
    const whatsappMessage = `Hi World Class Cars,

*Name:* ${formData.fullName}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Subject:* ${formData.subject}

*Message:*
${formData.message}

Looking forward to hearing from you!`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappURL = `https://wa.me/263779999774?text=${encodedMessage}`
    
    setSelectedMethod('whatsapp')
    setIsAnimating(true)
    
    setTimeout(() => {
      window.open(whatsappURL, '_blank')
      setTimeout(() => {
        onClose()
        setSelectedMethod(null)
        setIsAnimating(false)
      }, 1000)
    }, 500)
  }

  const handleEmail = () => {
    const emailSubject = encodeURIComponent(`${formData.subject} - ${formData.fullName}`)
    const emailBody = encodeURIComponent(`Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}`)

    const emailURL = `mailto:info@worldclasscars.co.zw?subject=${emailSubject}&body=${emailBody}`
    
    setSelectedMethod('email')
    setIsAnimating(true)
    
    setTimeout(() => {
      window.location.href = emailURL
      setTimeout(() => {
        onClose()
        setSelectedMethod(null)
        setIsAnimating(false)
      }, 1000)
    }, 500)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-zinc-900 border border-white/10 text-white">
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2">Message Ready!</h3>
          <p className="text-zinc-400 mb-6">
            Your information has been prepared. How would you like to send it?
          </p>

          <div className="space-y-3">
            <Button
              onClick={handleWhatsApp}
              disabled={isAnimating}
              className={`w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-4 flex items-center justify-center gap-3 transition-all duration-300 ${
                selectedMethod === 'whatsapp' ? 'scale-105 bg-green-700' : ''
              }`}
            >
              {selectedMethod === 'whatsapp' ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Opening WhatsApp...
                </div>
              ) : (
                <>
                  <MessageCircle className="h-5 w-5" />
                  Send via WhatsApp
                </>
              )}
            </Button>

            <Button
              onClick={handleEmail}
              disabled={isAnimating}
              variant="outline"
              className={`w-full border-white/20 text-white hover:bg-white/10 rounded-lg py-4 flex items-center justify-center gap-3 transition-all duration-300 ${
                selectedMethod === 'email' ? 'scale-105 bg-white/10' : ''
              }`}
            >
              {selectedMethod === 'email' ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Opening Email...
                </div>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  Send via Email
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-zinc-500 mt-4">
            Both options will pre-fill your message with the information you provided
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
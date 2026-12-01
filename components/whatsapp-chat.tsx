"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Send,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  Headphones,
  HeartPulse,
  Wrench,
  Coffee,
  Globe,
  Shield,
  ArrowRight,
  CheckCircle,
  Clock,
  Minimize2,
  Maximize2,
  RefreshCcw,
} from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "text" | "service" | "form"
  service?: any
}

interface Service {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  fields: Array<{
    name: string
    label: string
    type: "text" | "email" | "tel" | "textarea" | "select"
    required: boolean
    options?: string[]
  }>
}

interface WhatsAppChatProps {
  whatsappNumber?: string
  email?: string
  onClose?: () => void
}

export default function WhatsAppChat({ whatsappNumber = "919300017002", email, onClose }: WhatsAppChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentStep, setCurrentStep] = useState<"welcome" | "services" | "form" | "complete">("welcome")
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const services: Service[] = [
    {
      id: "hearing-test",
      title: "Book Hearing Test",
      description: "Schedule a comprehensive audiometry test",
      icon: <HeartPulse className="h-5 w-5" />,
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "location", label: "Preferred Location", type: "select", required: true, options: ["Clinic Visit", "Home Visit"] },
        { name: "concern", label: "Primary Concern", type: "textarea", required: false },
      ],
    },
    {
      id: "hearing-aid-trial",
      title: "Hearing Aid Trial",
      description: "Try latest devices from top brands",
      icon: <Headphones className="h-5 w-5" />,
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "budget", label: "Budget Range", type: "select", required: true, options: ["Budget Friendly", "Mid Range", "Premium", "Top of the line"] },
      ],
    },
    {
      id: "repair",
      title: "Repair & Service",
      description: "Service for existing hearing aids",
      icon: <Wrench className="h-5 w-5" />,
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "brand", label: "Device Brand", type: "text", required: true },
        { name: "issue", label: "Issue Description", type: "textarea", required: true },
      ],
    },
    {
      id: "general",
      title: "General Inquiry",
      description: "Have a question? Ask Khushi!",
      icon: <MessageCircle className="h-5 w-5" />,
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "question", label: "Your Question", type: "textarea", required: true },
      ],
    },
  ]

  useEffect(() => {
    if (isOpen) {
      // Add welcome message
      if (messages.length === 0) {
        setTimeout(() => {
          addMessage("Namaste! 🙏 Welcome to Chai with Khushi. I'm your personal hearing care assistant.", "bot")
          setTimeout(() => {
            addMessage("How can I help you hear better today?", "bot")
            setCurrentStep("services")
          }, 1000)
        }, 500)
      }
    }
  }, [isOpen])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const addMessage = (text: string, sender: "user" | "bot", type: "text" | "service" | "form" = "text", service?: any) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      type,
      service,
    }
    setMessages(prev => [...prev, message])
  }

  const simulateTyping = (callback: () => void, delay: number = 1000) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, delay)
  }

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service)
    simulateTyping(() => {
      addMessage(`You've selected "${service.title}". I just need a few details to get this started.`, "bot")
      setCurrentStep("form")
    })
  }

  const handleFormSubmit = () => {
    const requiredFields = selectedService?.fields.filter(field => field.required) || []
    const missingFields = requiredFields.filter(field => !formData[field.name])

    if (missingFields.length > 0) {
      addMessage(`Please fill in all required fields: ${missingFields.map(f => f.label).join(", ")}`, "bot")
      return
    }

    simulateTyping(() => {
      addMessage("Perfect! I've noted down your details.", "bot")
      setTimeout(() => {
        addMessage("Let's move to WhatsApp to finalize this. Click the button below! ☕", "bot")
        setCurrentStep("complete")
      }, 1000)
    })
  }

  const handleComplete = () => {
    const message = `*Chai with Khushi Inquiry* ☕\n\n*Service:* ${selectedService?.title}\n\n*Details:*\n${Object.entries(formData).map(([key, value]) => {
      const field = selectedService?.fields.find(f => f.name === key)
      return `• ${field?.label || key}: ${value}`
    }).join('\n')}\n\nSent via Website Bot`

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank")
    if (onClose) onClose()
    setIsOpen(false)
  }

  const renderServiceCard = (service: Service) => (
    <Card
      key={service.id}
      className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-teal-100 hover:border-teal-300 touch-manipulation bg-white/50 backdrop-blur-sm"
      onClick={() => handleServiceSelect(service)}
    >
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 flex-shrink-0">
            {service.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-xs sm:text-sm mb-1 text-gray-800">{service.title}</h3>
            <p className="text-xs text-gray-500">{service.description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const renderFormField = (field: any) => {
    const commonProps = {
      name: field.name,
      placeholder: field.label,
      required: field.required,
      value: formData[field.name] || "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [field.name]: e.target.value }))
      },
      className: "border-gray-200 focus:border-teal-500 text-sm",
    }

    switch (field.type) {
      case "textarea":
        return <Textarea {...commonProps} rows={2} />
      case "select":
        return (
          <select {...commonProps} className="flex h-9 sm:h-10 w-full rounded-md border border-gray-200 bg-background px-2 sm:px-3 py-2 text-xs sm:text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
            <option value="">Select {field.label}</option>
            {field.options?.map((option: string) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        )
      default:
        return <Input {...commonProps} type={field.type} />
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-2xl flex items-center justify-center z-50 transition-all group hover:scale-110"
        aria-label="Chat with Khushi"
      >
        <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 animate-pulse" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
          <span className="text-[10px] text-white font-bold">1</span>
        </div>
        <span className="absolute right-full mr-3 bg-white px-3 py-1 rounded-lg text-xs font-bold text-gray-700 shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chai with Khushi? ☕
        </span>
      </button>
    )
  }

  return (
    <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] transition-all duration-300 ${isMinimized ? "w-72 h-16 sm:w-80" : "w-[calc(100vw-2rem)] sm:w-[380px] h-[calc(100vh-8rem)] sm:h-[600px] max-w-sm sm:max-w-none"
      }`}>
      <Card className="w-full h-full shadow-2xl border-0 bg-white/95 backdrop-blur-xl flex flex-col overflow-hidden rounded-2xl ring-1 ring-black/5">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
                <Coffee className="h-5 w-5 text-white" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-teal-600 rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold text-sm">Chai with Khushi Bot</h3>
              <p className="text-xs text-teal-100/90">Always here to listen • Online</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 p-0 text-white hover:bg-white/20 hover:text-white"
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setIsOpen(false)
                if (onClose) onClose()
              }}
              className="h-8 w-8 p-0 text-white hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${message.sender === "user"
                      ? "bg-teal-600 text-white rounded-tr-none"
                      : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                      }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p className={`text-[10px] mt-1 ${message.sender === "user" ? "text-teal-100" : "text-gray-400"}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                    <div className="flex space-x-1.5">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Service Selection */}
              {currentStep === "services" && (
                <div className="space-y-3 pt-2">
                  <div className="text-center text-xs font-medium text-gray-400 uppercase tracking-wider mb-4">
                    Select a topic
                  </div>
                  <div className="grid gap-2.5">
                    {services.map(renderServiceCard)}
                  </div>
                </div>
              )}

              {/* Form */}
              {currentStep === "form" && selectedService && (
                <div className="space-y-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-2">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                    <div className="p-1.5 bg-teal-50 rounded-md text-teal-600">
                      {selectedService.icon}
                    </div>
                    <h4 className="font-semibold text-sm text-gray-800">{selectedService.title}</h4>
                  </div>

                  <div className="space-y-3">
                    {selectedService.fields.map((field) => (
                      <div key={field.name}>
                        <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
                          {field.label} {field.required && <span className="text-red-500">*</span>}
                        </label>
                        {renderFormField(field)}
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={handleFormSubmit}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 mt-2 rounded-xl text-sm font-semibold shadow-lg shadow-teal-200"
                  >
                    Submit Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Complete */}
              {currentStep === "complete" && (
                <div className="text-center space-y-4 py-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Ready to Chat!</h4>
                    <p className="text-xs text-gray-500 mb-4 px-4">
                      I've prepared your inquiry. Tap the button below to open WhatsApp.
                    </p>
                    <Button
                      onClick={handleComplete}
                      className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-6 rounded-xl font-bold shadow-lg shadow-green-200"
                    >
                      Open WhatsApp Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </>
        )}
      </Card>
    </div>
  )
}




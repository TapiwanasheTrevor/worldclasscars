"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronRight, Calendar, MapPin, Car, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import MainNav from "@/components/main-nav"
import SiteFooter from "@/components/site-footer"

const carCategories = [
  {
    id: 'fuel-saver',
    name: 'Fuel Saver',
    description: 'Economical cars perfect for city driving',
    cars: [
      { name: 'Toyota Aqua', image: '/fleet/toyota-aqua.png' },
      { name: 'Honda Fit Hybrid', image: '/fleet/honda-fit-hybrid.jpg' },
      { name: 'Honda Fit', image: '/fleet/honda-fit.jpeg' }
    ]
  },
  {
    id: 'mid-suv',
    name: 'Mid-size SUV',
    description: 'Comfortable SUVs for family trips and adventures',
    cars: [
      { name: 'Toyota Fortuner D4D', image: '/fleet/toyota-fortuner-d4d.jpeg' },
      { name: 'Toyota Fortuner GD6', image: '/fleet/toyota-fortuner-gd6.jpeg' }
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Premium vehicles for special occasions',
    cars: [
      { name: 'Mercedes S-Class', image: '/fleet/sclass.avif' }
    ]
  },
  {
    id: 'group',
    name: 'Group Transport',
    description: 'Large vehicles for group travel',
    cars: [
      { name: 'Toyota Coaster', image: '/fleet/toyota-coaster.jpg' }
    ]
  }
]

const pickupLocations = [
  'Harare Airport',
  'Harare CBD'
]

export default function BookingPage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedCar, setSelectedCar] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [pickupLocation, setPickupLocation] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  const handleWhatsAppInquiry = () => {
    if (!selectedCategory || !selectedCar || !pickupDate || !returnDate || !pickupLocation) {
      alert('Please fill in all required fields')
      return
    }

    const message = `Hi! I'd like to inquire about renting a car:%0A%0ACar Category: ${selectedCategory}%0ACar Model: ${selectedCar}%0APickup Date: ${pickupDate}%0AReturn Date: ${returnDate}%0APickup Location: ${pickupLocation}%0ACustomer Name: ${customerName}%0APhone: ${customerPhone}%0A%0APlease provide pricing and availability. Thank you!`
    
    const whatsappNumber = '+263777123456' // Replace with actual WhatsApp business number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`
    
    window.open(whatsappUrl, '_blank')
  }

  const selectedCategoryData = carCategories.find(cat => cat.id === selectedCategory)

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <MainNav />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/placeholder.svg?height=1000&width=2000"
              alt="Booking"
              fill
              className="object-cover brightness-[0.2]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl">
              <Badge className="bg-red-500/10 text-red-500 border-red-500/20 mb-4">BOOKING</Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Book Your <span className="text-red-500">Dream Car</span>
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-2xl">
                Complete your booking in a few simple steps and get ready to experience luxury on wheels.
              </p>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-16 relative">
          <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-red-600/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-red-600/10 to-transparent rounded-full blur-3xl"></div>

          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">Book Your Car</h2>
              
              <Card className="bg-zinc-900/50 border border-white/10 rounded-xl overflow-hidden">
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {/* Customer Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-zinc-400">Full Name *</Label>
                        <Input
                          id="name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="bg-zinc-800 border-white/10 text-white"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-zinc-400">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="bg-zinc-800 border-white/10 text-white"
                          placeholder="+263 77X XXX XXX"
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="pickup-date" className="text-zinc-400 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Pickup Date *
                        </Label>
                        <Input
                          id="pickup-date"
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="bg-zinc-800 border-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="return-date" className="text-zinc-400 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Return Date *
                        </Label>
                        <Input
                          id="return-date"
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="bg-zinc-800 border-white/10 text-white"
                        />
                      </div>
                    </div>

                    {/* Pickup Location */}
                    <div className="space-y-2">
                      <Label htmlFor="pickup-location" className="text-zinc-400 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Pickup Location *
                      </Label>
                      <Select value={pickupLocation} onValueChange={setPickupLocation}>
                        <SelectTrigger className="bg-zinc-800 border-white/10 text-white">
                          <SelectValue placeholder="Select pickup location" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-800 border-white/10">
                          {pickupLocations.map((location) => (
                            <SelectItem key={location} value={location} className="text-white focus:bg-zinc-700">
                              {location}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Car Category */}
                    <div className="space-y-4">
                      <Label className="text-zinc-400 flex items-center gap-2">
                        <Car className="h-4 w-4" />
                        Car Category *
                      </Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {carCategories.map((category) => (
                          <Card
                            key={category.id}
                            className={`cursor-pointer transition-all duration-300 ${
                              selectedCategory === category.id
                                ? 'bg-red-600/20 border-red-500'
                                : 'bg-zinc-800/50 border-white/10 hover:border-red-500/50'
                            }`}
                            onClick={() => {
                              setSelectedCategory(category.id)
                              setSelectedCar('') // Reset car selection when category changes
                            }}
                          >
                            <CardContent className="p-4">
                              <h3 className="text-white font-bold mb-1">{category.name}</h3>
                              <p className="text-zinc-400 text-sm mb-3">{category.description}</p>
                              <div className="text-xs text-zinc-500">
                                Available: {category.cars.map(car => car.name).join(', ')}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Specific Car Selection */}
                    {selectedCategory && selectedCategoryData && (
                      <div className="space-y-4">
                        <Label className="text-zinc-400">Choose Specific Car</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {selectedCategoryData.cars.map((car) => (
                            <Card
                              key={car.name}
                              className={`cursor-pointer transition-all duration-300 ${
                                selectedCar === car.name
                                  ? 'bg-red-600/20 border-red-500'
                                  : 'bg-zinc-800/50 border-white/10 hover:border-red-500/50'
                              }`}
                              onClick={() => setSelectedCar(car.name)}
                            >
                              <div className="relative aspect-[16/9] overflow-hidden rounded-t-lg">
                                <Image
                                  src={car.image}
                                  alt={car.name}
                                  fill
                                  className="object-cover transition-transform duration-300 hover:scale-105"
                                />
                              </div>
                              <CardContent className="p-4">
                                <h4 className="text-white font-medium">{car.name}</h4>
                                <Badge className="mt-2 bg-red-600/20 text-red-400 border-red-500/50">
                                  {selectedCategoryData.name}
                                </Badge>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* WhatsApp Inquiry Button */}
                    <div className="pt-6 border-t border-white/10">
                      <Button
                        onClick={handleWhatsAppInquiry}
                        className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-green-700/20 flex items-center justify-center gap-3"
                        disabled={!selectedCategory || !selectedCar || !pickupDate || !returnDate || !pickupLocation}
                      >
                        <MessageCircle className="h-6 w-6" />
                        Send WhatsApp Inquiry
                      </Button>
                      
                      {(!selectedCategory || !selectedCar || !pickupDate || !returnDate || !pickupLocation) && (
                        <p className="text-zinc-400 text-sm text-center mt-3">
                          Please fill in all required fields to send inquiry
                        </p>
                      )}
                      
                      <div className="mt-4 p-4 bg-zinc-800/50 rounded-lg border border-white/10">
                        <h4 className="text-white font-medium mb-2">What happens next?</h4>
                        <ul className="text-zinc-400 text-sm space-y-1">
                          <li>• Your inquiry will be sent directly to our WhatsApp</li>
                          <li>• We'll respond with pricing and availability</li>
                          <li>• Booking confirmation and payment details will follow</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

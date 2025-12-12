"use client"

import { useState, use } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, MapPin, Calendar, Clock, CreditCard } from "lucide-react"

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    // Mock service data - in a real app fetch based on params.id
    const service = {
        name: "Standard Cleaning",
        provider: "Sunita Devi",
        price: "₹299",
        duration: "45 mins",
        rating: 4.9,
    }

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            // Redirect to tracking page with a random booking ID
            router.push(`/tracking/${Math.floor(Math.random() * 10000)}`)
        }, 1500)
    }

    return (
        <div className="container mx-auto px-4 py-24 md:py-32 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Complete your Booking</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Booking Form */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-primary" />
                            Service Address
                        </h2>
                        <form id="booking-form" onSubmit={handleBooking} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="Enter your name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" placeholder="+91 98765 43210" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="address">Address Line 1</Label>
                                <Input id="address" placeholder="Flat No., Building Name" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="address2">Address Line 2 (Optional)</Label>
                                <Input id="address2" placeholder="Street, Area" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="pincode">Pincode</Label>
                                    <Input id="pincode" placeholder="110001" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" value="New Delhi" disabled />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            Slot Selection
                        </h2>
                        <div className="grid grid-cols-3 gap-3">
                            {["Today, 4:00 PM", "Today, 5:00 PM", "Tomorrow, 10:00 AM"].map((slot) => (
                                <Button key={slot} variant="outline" className="h-auto py-3 px-2 text-sm justify-start">
                                    {slot}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-primary" />
                            Payment Method
                        </h2>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800">
                                <div className="h-4 w-4 rounded-full border border-primary bg-primary" />
                                <span className="font-medium">Pay via UPI</span>
                            </div>
                            <div className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800">
                                <div className="h-4 w-4 rounded-full border border-gray-300" />
                                <span className="font-medium">Cash after service</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="md:col-span-1">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm sticky top-24">
                        <h2 className="text-lg font-bold mb-4">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-medium">{service.name}</p>
                                    <p className="text-sm text-muted-foreground">{service.provider}</p>
                                </div>
                                <p className="font-semibold">{service.price}</p>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{service.duration}</span>
                            </div>
                        </div>

                        <div className="border-t pt-4 space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>Item Total</span>
                                <span>{service.price}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Taxes & Fees</span>
                                <span>₹29</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                                <span>Total</span>
                                <span>₹328</span>
                            </div>
                        </div>

                        <Button
                            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white"
                            size="lg"
                            form="booking-form"
                            disabled={isLoading}
                        >
                            {isLoading ? "Processing..." : "Proceed to Pay"}
                        </Button>

                        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                            <Zap className="h-3 w-3 text-primary" />
                            <span>100% Safe & Secure Payment</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

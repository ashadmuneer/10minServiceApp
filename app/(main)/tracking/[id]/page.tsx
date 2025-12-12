"use client"

import { useEffect, useState, use } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, Clock, MapPin, Phone, ShieldCheck, Star } from "lucide-react"

export default function TrackingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const [activeStep, setActiveStep] = useState(1)

    useEffect(() => {
        // Simulate progress
        const timer1 = setTimeout(() => setActiveStep(2), 2000)
        const timer2 = setTimeout(() => setActiveStep(3), 5000)

        return () => {
            clearTimeout(timer1)
            clearTimeout(timer2)
        }
    }, [])

    const steps = [
        { title: "Booking Confirmed", time: "10:30 AM", status: "completed" },
        { title: "Partner Assigned", time: "10:32 AM", status: "completed" },
        { title: "Partner On the Way", time: "10:35 AM", status: "active" },
        { title: "Arrived at Location", time: "Expected 10:45 AM", status: "pending" },
        { title: "Service Started", time: "-", status: "pending" },
    ]

    return (
        <div className="container mx-auto px-4 py-24 md:py-32 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold">Booking #{id}</h1>
                <p className="text-muted-foreground">Live Status Tracking</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm mb-8">
                {/* Map Placeholder */}
                <div className="bg-gray-100 dark:bg-slate-800 h-48 w-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+Delhi&zoom=13&size=600x300&key=YOUR_API_KEY_HERE')] bg-cover opacity-50 grayscale" />
                    <div className="z-10 bg-white dark:bg-black px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">Partner is 8 mins away</span>
                    </div>
                </div>

                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
                                {/* Avatar */}
                                <div className="h-full w-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                    SD
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold">Sunita Devi</h3>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                    <span>4.9 (124 reviews)</span>
                                </div>
                            </div>
                        </div>
                        <Button size="icon" className="rounded-full h-10 w-10 bg-green-500 hover:bg-green-600">
                            <Phone className="h-5 w-5" />
                        </Button>
                    </div>

                    <div className="space-y-6 relative ml-2">
                        {/* Vertical Line */}
                        <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gray-200 dark:bg-slate-800" />

                        {steps.map((step, index) => {
                            let icon = <Circle className="h-6 w-6 text-gray-300 bg-white dark:bg-slate-900 z-10" />
                            let textColor = "text-muted-foreground"

                            if (index < activeStep) {
                                icon = <CheckCircle2 className="h-6 w-6 text-green-500 bg-white dark:bg-slate-900 z-10 fill-white" />
                                textColor = "text-foreground"
                            } else if (index === activeStep) {
                                icon = <div className="h-6 w-6 rounded-full border-2 border-primary bg-white dark:bg-slate-900 z-10 flex items-center justify-center">
                                    <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                                </div>
                                textColor = "text-primary font-medium"
                            }

                            return (
                                <div key={index} className="flex gap-4 relative">
                                    {icon}
                                    <div className={`${textColor}`}>
                                        <p className="text-sm font-medium leading-none">{step.title}</p>
                                        <p className="text-xs mt-1 text-muted-foreground">{step.time}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-sm flex items-start gap-3 border-t border-blue-100 dark:border-blue-900/50">
                    <ShieldCheck className="h-5 w-5 shrink-0" />
                    <p>
                        Your service is insured. Our partner follows strict safety protocols.
                        <span className="font-semibold underline ml-1 cursor-pointer">Learn more</span>
                    </p>
                </div>
            </div>
        </div>
    )
}

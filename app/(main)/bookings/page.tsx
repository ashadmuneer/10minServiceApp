"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, ArrowRight, Star } from "lucide-react"

export default function BookingsPage() {
    const activeBookings = [
        {
            id: "12345",
            service: "Home Cleaning",
            provider: "Sunita Devi",
            price: "₹299",
            date: "Today, 4:00 PM",
            status: "On the way",
            statusColor: "text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400",
        },
    ]

    const pastBookings = [
        {
            id: "98765",
            service: "AC Repair",
            provider: "Rahul Kumar",
            price: "₹599",
            date: "Dec 10, 2024",
            status: "Completed",
            statusColor: "text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400",
            rating: 5,
        },
        {
            id: "87654",
            service: "Plumbing",
            provider: "Amit Singh",
            price: "₹150",
            date: "Nov 28, 2024",
            status: "Completed",
            statusColor: "text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400",
            rating: 4,
        },
    ]

    return (
        <div className="container mx-auto px-4 py-24 md:py-32 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

            <div className="space-y-8">
                {/* Active Bookings */}
                <section>
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Active Bookings
                    </h2>
                    {activeBookings.length > 0 ? (
                        <div className="grid gap-4">
                            {activeBookings.map((booking) => (
                                <div
                                    key={booking.id}
                                    className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-bold text-lg">{booking.service}</h3>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.statusColor}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground text-sm">
                                            {booking.provider} • {booking.date}
                                        </p>
                                        <p className="font-semibold">{booking.price}</p>
                                    </div>
                                    <Link href={`/tracking/${booking.id}`}>
                                        <Button className="w-full md:w-auto">
                                            Track Booking
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground italic">No active bookings.</p>
                    )}
                </section>

                {/* Past Bookings */}
                <section>
                    <h2 className="text-xl font-semibold mb-4">Past Bookings</h2>
                    <div className="grid gap-4">
                        {pastBookings.map((booking) => (
                            <div
                                key={booking.id}
                                className="bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                            >
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-medium text-lg text-gray-700 dark:text-gray-300">
                                            {booking.service}
                                        </h3>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.statusColor}`}>
                                            {booking.status}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground text-sm">
                                        {booking.provider} • {booking.date}
                                    </p>
                                    <p className="font-semibold text-gray-600 dark:text-gray-400">{booking.price}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded text-yellow-700 dark:text-yellow-400 text-sm font-semibold">
                                        <Star className="h-4 w-4 mr-1 fill-current" />
                                        {booking.rating}
                                    </div>
                                    <Button variant="outline" size="sm">Invoice</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

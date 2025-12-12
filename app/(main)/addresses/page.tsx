"use client"

import { Button } from "@/components/ui/button"
import { MapPin, Plus, Pencil, Trash2, Home, Briefcase } from "lucide-react"

export default function AddressesPage() {
    const addresses = [
        {
            id: 1,
            type: "Home",
            icon: Home,
            text: "Flat 4B, Sunshine Apartments, Indiranagar, Bengaluru - 560038",
        },
        {
            id: 2,
            type: "Work",
            icon: Briefcase,
            text: "Tech Park, Sector 5, Salt Lake, Kolkata - 700091",
        },
    ]

    return (
        <div className="container mx-auto px-4 py-24 md:py-32 max-w-3xl">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Manage Addresses</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Address
                </Button>
            </div>

            <div className="grid gap-4">
                {addresses.map((addr) => (
                    <div
                        key={addr.id}
                        className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex items-start gap-4"
                    >
                        <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            <addr.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold flex items-center gap-2 mb-1">
                                {addr.type}
                                {addr.type === "Home" && (
                                    <span className="bg-gray-100 dark:bg-slate-800 text-xs px-2 py-0.5 rounded text-muted-foreground font-normal">Default</span>
                                )}
                            </h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                {addr.text}
                            </p>
                            <div className="flex gap-3">
                                <Button variant="outline" size="sm" className="h-8">
                                    <Pencil className="mr-1.5 h-3.5 w-3.5" />
                                    Edit
                                </Button>
                                <Button variant="ghost" size="sm" className="h-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                                    <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

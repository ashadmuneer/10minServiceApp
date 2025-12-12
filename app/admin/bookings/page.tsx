"use client"

import { Button } from "@/components/ui/button"
import { MoreHorizontal, Ban, CheckCircle } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const bookings = [
    {
        id: "BK-7829",
        customer: "Alice Johnson",
        professional: "Sunita Devi",
        service: "Home Cleaning",
        date: "Today, 4:00 PM",
        status: "On the way",
        amount: "₹299",
    },
    {
        id: "BK-7830",
        customer: "Bob Smith",
        professional: "Rajesh Kumar",
        service: "AC Repair",
        date: "Today, 6:00 PM",
        status: "Pending",
        amount: "₹599",
    },
    {
        id: "BK-7712",
        customer: "Charlie Brown",
        professional: "Amit Singh",
        service: "Plumbing",
        date: "Yesterday",
        status: "Completed",
        amount: "₹349",
    },
]

export default function BookingsManagementPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
                <div className="flex gap-2">
                    <Button variant="outline">Export CSV</Button>
                </div>
            </div>

            <div className="rounded-md border bg-white dark:bg-slate-900">
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">ID</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Customer</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Professional</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Service</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Amount</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td className="p-4 align-middle font-medium">{booking.id}</td>
                                    <td className="p-4 align-middle">{booking.customer}</td>
                                    <td className="p-4 align-middle">{booking.professional}</td>
                                    <td className="p-4 align-middle">{booking.service}</td>
                                    <td className="p-4 align-middle text-muted-foreground">{booking.date}</td>
                                    <td className="p-4 align-middle">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${booking.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                                booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-right font-medium">{booking.amount}</td>
                                    <td className="p-4 align-middle text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>
                                                    View Details
                                                </DropdownMenuItem>
                                                {booking.status !== 'Completed' && (
                                                    <>
                                                        <DropdownMenuItem>
                                                            <CheckCircle className="mr-2 h-4 w-4 text-green-500" /> Mark Complete
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem className="text-red-600">
                                                            <Ban className="mr-2 h-4 w-4" /> Cancel Booking
                                                        </DropdownMenuItem>
                                                    </>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

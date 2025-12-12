import { ServiceCard } from "@/components/ServiceCard";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
    {
        name: "Sunita Devi",
        role: "House Help & Cleaning",
        rating: 4.9,
        reviews: 124,
        price: "₹299",
        time: "8 mins",
        image: "user-1",
    },
    {
        name: "Rajesh Kumar",
        role: "Senior Electrician",
        rating: 4.8,
        reviews: 89,
        price: "₹399",
        time: "12 mins",
        image: "user-2",
    },
    {
        name: "Amit Singh",
        role: "Plumber",
        rating: 4.7,
        reviews: 56,
        price: "₹349",
        time: "15 mins",
        image: "user-3",
    },
    {
        name: "Priya Sharma",
        role: "Beauty & Spa",
        rating: 4.9,
        reviews: 210,
        price: "₹999",
        time: "25 mins",
        image: "user-4",
    },
    {
        name: "Vikram Singh",
        role: "Carpenter",
        rating: 4.6,
        reviews: 34,
        price: "₹499",
        time: "45 mins",
        image: "user-5",
    },
    {
        name: "Rahul Verma",
        role: "AC Repair",
        rating: 4.8,
        reviews: 112,
        price: "₹599",
        time: "10 mins",
        image: "user-6",
    },
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-20 pb-20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Available Professionals</h1>
                        <p className="text-muted-foreground mt-1">Found 42 professionals in your area ready to help.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-9">
                            <SlidersHorizontal className="mr-2 h-4 w-4" />
                            Filters
                        </Button>
                        <Button variant="outline" size="sm" className="h-9">
                            Sort by: Recommended
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </div>
    );
}

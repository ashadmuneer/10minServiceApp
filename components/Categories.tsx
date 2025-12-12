import { Zap, Home, PenTool, Droplet, User, Car, Shield, MoreHorizontal } from "lucide-react";
import Link from "next/link";

const categories = [
    { icon: Home, label: "Cleaning", color: "bg-blue-100 text-blue-600" },
    { icon: User, label: "Maid", color: "bg-pink-100 text-pink-600" },
    { icon: Zap, label: "Electrician", color: "bg-yellow-100 text-yellow-600" },
    { icon: Droplet, label: "Plumber", color: "bg-cyan-100 text-cyan-600" },
    { icon: PenTool, label: "Carpenter", color: "bg-amber-100 text-amber-600" },
    { icon: Car, label: "Car Wash", color: "bg-red-100 text-red-600" },
    { icon: Shield, label: "Security", color: "bg-emerald-100 text-emerald-600" },
    { icon: MoreHorizontal, label: "More", color: "bg-gray-100 text-gray-600" },
];

export function Categories() {
    return (
        <section className="py-20 bg-background">
            <div className="container px-4 md:px-6 mx-auto">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Our Services</h2>
                <p className="text-muted-foreground mb-10">Get expert help for every corner of your home.</p>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                    {categories.map((category, index) => (
                        <Link
                            key={index}
                            href="/services"
                            className="flex flex-col items-center justify-center p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all group"
                        >
                            <div className={`p-4 rounded-xl mb-3 transition-transform group-hover:scale-110 ${category.color}`}>
                                <category.icon className="h-6 w-6" />
                            </div>
                            <span className="font-medium text-sm">{category.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

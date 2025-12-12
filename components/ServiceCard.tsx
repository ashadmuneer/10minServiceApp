import Link from "next/link";
import { Star, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ServiceCardProps {
    name: string;
    role: string;
    rating: number;
    reviews: number;
    price: string;
    time: string;
    image: string;
}

export function ServiceCard({ name, role, rating, reviews, price, time, image }: ServiceCardProps) {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md overflow-hidden">
            <div className="relative h-48 w-full bg-muted">
                {/* Placeholder for real image, using a colored div or generate_image placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-secondary/10 text-secondary/30 font-bold text-4xl select-none">
                    {name.charAt(0)}
                </div>
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/90 px-2 py-1 rounded-md text-xs font-bold shadow-sm flex items-center gap-1">
                    <Clock className="h-3 w-3 text-primary" />
                    {time}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-lg">{name}</h3>
                        <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full border border-yellow-100 dark:border-yellow-900/50">
                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500">{rating}</span>
                        <span className="text-xs text-yellow-600/70 dark:text-yellow-500/70">({reviews})</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <MapPin className="h-3 w-3" />
                    <span>Within 2km • Verified Partner</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="text-lg font-bold">
                        {price}
                        <span className="text-sm font-normal text-muted-foreground"> / visit</span>
                    </div>
                    <Link href={`/book/${Math.floor(Math.random() * 100)}`}>
                        <Button>Book Now</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

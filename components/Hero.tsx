import { Button } from "@/components/ui/button";
import { Search, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 bg-gray-50 dark:bg-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />

            <div className="container relative z-10 px-4 md:px-6 mx-auto flex flex-col items-center">
                <div className="flex flex-col md:flex-row items-center gap-12 w-full">
                    <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                            Live in your area: 10 Minute Arrival
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                            Expert Help, <br className="hidden md:block" />
                            <span className="text-primary relative inline-block">
                                Lightning Fast.
                                <svg
                                    className="absolute -bottom-2 left-0 w-full h-3 text-primary/30 -z-10"
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 5 Q 50 10 100 5"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="none"
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p className="max-w-[700px] text-lg md:text-xl text-muted-foreground mb-10 mx-auto md:mx-0">
                            Book maids, electricians, plumbers, and more. Creating a safer, cleaner home has never been this fast.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-lg mb-12 p-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-border/50 mx-auto md:mx-0">
                            {/* Mock Location Input */}
                            <div className="flex items-center px-4 py-2 w-full sm:w-auto border-b sm:border-b-0 sm:border-r border-border min-w-[140px]">
                                <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                                <span className="text-sm font-medium">New Delhi</span>
                            </div>

                            {/* Mock Search Input */}
                            <div className="flex-1 flex items-center px-4 py-2 w-full">
                                <Search className="h-4 w-4 text-muted-foreground mr-2" />
                                <input
                                    type="text"
                                    placeholder="What do you need help with?"
                                    className="w-full bg-transparent border-none focus:outline-none text-sm"
                                />
                            </div>

                            <Button size="lg" className="w-full sm:w-auto rounded-xl">
                                Go <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </div>

                        {/* Social Proof / Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-sm text-muted-foreground mt-8">
                            <div className="flex flex-col items-center md:items-start gap-1">
                                <span className="font-bold text-2xl text-foreground">10m+</span>
                                <span>Bookings</span>
                            </div>
                            <div className="flex flex-col items-center md:items-start gap-1">
                                <span className="font-bold text-2xl text-foreground">4.8/5</span>
                                <span>Average Rating</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="flex-1 relative w-full aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500">
                        <Image
                            src="/hero.png"
                            alt="Professional Service Worker"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-6 left-6 text-white">
                            <p className="font-bold text-lg">Priya S.</p>
                            <p className="text-sm opacity-90">Top Rated Cleaner • 5 Stars</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

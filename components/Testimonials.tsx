import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Aditi Rao",
        location: "Mumbai",
        review: "The 10-minute promise is real! My electrician arrived literally 8 minutes after I booked. Super professional work.",
        rating: 5,
        initial: "A",
    },
    {
        name: "Suresh Menon",
        location: "Bangalore",
        review: "Booked a deep cleaning session. The team was polite, thorough, and very respectful of my home. Highly recommended!",
        rating: 5,
        initial: "S",
    },
    {
        name: "Pooja Patel",
        location: "Delhi",
        review: "I love how easy the app is to use. Found a reliable plumber instantly when I had an emergency leak.",
        rating: 4,
        initial: "P",
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-gray-50 dark:bg-slate-900/50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Trusted by Millions</h2>
                    <p className="text-muted-foreground">See what our happy customers are saying about their QuickFix experience.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white dark:bg-card p-8 rounded-2xl shadow-sm border border-border flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white text-2xl font-bold mb-6">
                                {t.initial}
                            </div>
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />
                                ))}
                            </div>
                            <p className="text-muted-foreground mb-6 italic">"{t.review}"</p>
                            <div>
                                <h4 className="font-bold text-foreground">{t.name}</h4>
                                <span className="text-xs text-muted-foreground">{t.location}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

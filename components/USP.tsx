import { Clock, ShieldCheck, ThumbsUp } from "lucide-react";

export function USP() {
    return (
        <section className="py-20 bg-muted/50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center text-center p-6">
                        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                            <Clock className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">10 Minute Arrival</h3>
                        <p className="text-muted-foreground">The fastest service in town. Our pros are stationed in your neighborhood, ready to sprint.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6">
                        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                            <ShieldCheck className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Verified Partners</h3>
                        <p className="text-muted-foreground">Background checked, skilled, and trained. We only send professionals you can trust.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6">
                        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                            <ThumbsUp className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Satisfaction Guarantee</h3>
                        <p className="text-muted-foreground">Not happy with the work? We'll redo it for free. Your peace of mind is our priority.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

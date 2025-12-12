import Link from "next/link";
import { Twitter, Instagram, Facebook, Linkedin, Zap } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-100 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 pt-16 pb-8">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                                <Zap className="h-5 w-5 fill-white" />
                            </div>
                            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-200">
                                QuickFix
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                            Quality home services, on demand. Experienced, hand-picked professionals to serve you at your doorstep.
                        </p>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-bold text-foreground mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">About us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Investor Relations</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms & conditions</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Anti-discrimination policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">ESG Impact</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* For Customers */}
                    <div>
                        <h3 className="font-bold text-foreground mb-4">For Customers</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">QuickFix Reviews</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Categories near you</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact us</Link></li>
                        </ul>
                    </div>

                    {/* For Professionals & Social */}
                    <div>
                        <h3 className="font-bold text-foreground mb-4">For Professionals</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground mb-8">
                            <li><Link href="#" className="hover:text-primary transition-colors">Register as a professional</Link></li>
                        </ul>

                        <h3 className="font-bold text-foreground mb-4">Follow us</h3>
                        <div className="flex gap-4">
                            <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 hover:text-primary hover:border-primary transition-all">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 hover:text-pink-600 hover:border-pink-600 transition-all">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 hover:text-blue-600 hover:border-blue-600 transition-all">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 hover:text-blue-700 hover:border-blue-700 transition-all">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-slate-800 pt-8 mt-8 text-xs text-muted-foreground">
                    <p className="mb-2">* As on December 31, 2024</p>
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                        <p>
                            © Copyright 2025 QuickFix Limited (formerly known as QuickFix Technologies India Limited). All rights reserved.
                        </p>
                        <p>CIN: L74140DL2014PLC274413</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

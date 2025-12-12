"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap } from "lucide-react";

export default function LoginPage() {
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify({ name: "Demo User", email: "demo@example.com" }));
        // Dispatch a custom event to notify Navbar immediately
        window.dispatchEvent(new Event("storage"));
        window.location.href = "/";
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-slate-950 px-4 py-12">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                    <Zap className="h-6 w-6 fill-white" />
                </div>
                <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-200">
                    QuickFix
                </span>
            </Link>

            <div className="w-full max-w-sm space-y-6 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-800">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
                    <p className="text-sm text-muted-foreground">
                        Enter your email to sign in to your account
                    </p>
                </div>
                <form className="space-y-4" onSubmit={handleLogin}>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" placeholder="m@example.com" required type="email" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            <Link
                                href="#"
                                className="text-xs font-medium text-primary hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <Input id="password" required type="password" />
                    </div>
                    <Button className="w-full" type="submit">
                        Sign In
                    </Button>
                </form>
                <div className="text-center text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="font-semibold text-primary hover:underline">
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}

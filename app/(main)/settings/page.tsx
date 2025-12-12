"use client"

import { Button } from "@/components/ui/button"
import { Bell, Moon, Globe, Shield, Smartphone } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="container mx-auto px-4 py-24 md:py-32 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">Settings</h1>

            <div className="space-y-6">

                {/* Notifications */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                        <Bell className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold">Notifications</h2>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Order Updates</p>
                                <p className="text-sm text-muted-foreground">Receive updates about your booking status.</p>
                            </div>
                            <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Promotions</p>
                                <p className="text-sm text-muted-foreground">Receive emails about new offers.</p>
                            </div>
                            <div className="h-6 w-11 bg-gray-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Appearance */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                        <Moon className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold">Appearance</h2>
                    </div>
                    <div className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Dark Mode</p>
                                <p className="text-sm text-muted-foreground">Switch between light and dark themes.</p>
                            </div>
                            {/* Mock toggle - real implementation would use next-themes */}
                            <div className="h-6 w-11 bg-gray-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                        <Shield className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold">Privacy & Security</h2>
                    </div>
                    <div className="p-4 space-y-2">
                        <Button variant="outline" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
                            Delete Account
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    )
}

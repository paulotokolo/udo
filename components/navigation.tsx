"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Menu, X, Zap, Car, Shield, Phone, Info, Globe } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Solutions", href: "/solutions", icon: Globe },
    { name: "Technology", href: "/technology", icon: Zap },
    { name: "Safety", href: "/safety", icon: Shield },
    { name: "About", href: "/about", icon: Info },
    { name: "Contact", href: "/contact", icon: Phone },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative">
              <Car className="h-8 w-8 text-blue-500" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse" />
            </div>
            <span className="font-space-grotesk font-bold text-xl bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              CHARIOTH
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/demo">Request Demo</Link>
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-white border-l border-border data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right transition-all duration-300 ease-in-out">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center space-x-3 py-6 border-b border-border">
                  <div className="relative">
                    <Car className="h-8 w-8 text-blue-600" />
                    <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <span className="font-space-grotesk font-bold text-xl bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                    CHARIOTH
                  </span>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 py-6">
                  <div className="space-y-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-4 px-4 py-3 text-lg font-medium hover:bg-gray-100 hover:text-blue-600 rounded-lg transition-all duration-200 group"
                        >
                          <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500/10 to-green-500/10 group-hover:from-blue-500/20 group-hover:to-green-500/20 transition-all duration-200">
                            <Icon className="h-5 w-5 text-blue-600" />
                          </div>
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="border-t border-border pt-6 space-y-3">
                  <Button variant="outline" className="w-full text-lg py-6 border-blue-200 hover:bg-blue-50 hover:border-blue-300" asChild>
                    <Link href="/demo">Request Demo</Link>
                  </Button>
                  <Button className="w-full text-lg py-6 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600" asChild>
                    <Link href="/contact">Get Started</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
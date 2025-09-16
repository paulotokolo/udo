import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Car, Mail, MapPin, Phone, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Car className="h-8 w-8 text-blue-500" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse" />
              </div>
              <span className="font-space-grotesk font-bold text-xl bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
                CHARIOTH
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Revolutionizing mobility across campuses and estates with intelligent electric vehicle solutions.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Twitter className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Linkedin className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Github className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solutions/cmaas" className="text-muted-foreground hover:text-foreground transition-colors">
                  Campus Mobility
                </Link>
              </li>
              <li>
                <Link href="/solutions/emaas" className="text-muted-foreground hover:text-foreground transition-colors">
                  Estate Mobility
                </Link>
              </li>
              <li>
                <Link href="/solutions/city" className="text-muted-foreground hover:text-foreground transition-colors">
                  City-wide Transport
                </Link>
              </li>
              <li>
                <Link href="/technology" className="text-muted-foreground hover:text-foreground transition-colors">
                  Smart Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-foreground transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-muted-foreground hover:text-foreground transition-colors">
                  News & Media
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-muted-foreground hover:text-foreground transition-colors">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  Lagos, Nigeria<br />
                  Pan-Africa Operations
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <Link 
                  href="mailto:hello@charioth.express" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  hello@charioth.express
                </Link>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <Link 
                  href="tel:+2341234567890" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  +234 (0) 123 456 7890
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © {currentYear} CHARIOTH EXPRESS LIMITED. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="text-muted-foreground hover:text-foreground transition-colors">
              Security
            </Link>
            <Link href="/status" className="text-muted-foreground hover:text-foreground transition-colors">
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
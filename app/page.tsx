'use client';
// ⚡ PowerCalc GH - ECG Unit Calculator
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-4 sm:px-8 py-6 border-b border-border">
        <h1 className="font-serif text-2xl font-bold text-accent">
          PowerCalc GH
        </h1>
        <div className="flex gap-4 items-center text-sm">
          <Link href="/privacy" className="hover:text-accent transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-accent transition-colors">
            Terms
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col lg:flex-row items-center px-4 sm:px-8 py-12 lg:py-20 max-w-7xl mx-auto min-h-[calc(100vh-100px)] gap-12 lg:gap-0 lg:justify-between">
        {/* Left Content */}
        <div className="flex-1 w-full lg:pr-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 bg-secondary px-4 py-2 rounded-full border border-accent/20">
            <span className="text-lg">⚡</span>
            <span className="text-sm font-medium text-accent">Built for Ghana 🇬🇭</span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-pretty">
            How long will my units last?
          </h2>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg text-balance">
            Stop guessing why your ECG units finish so fast. Enter your prepaid credit, tap your appliances, and see the exact answer in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.29.89 3.08.89.9 0 2.3-1.1 3.88-1.04 2.5.12 4.57 1.52 5.7 4.47-5.16 3.15-4.3 9.36-1.66 11.35zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Download on App Store
            </a>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-accent text-accent font-medium rounded-lg hover:bg-secondary transition-all duration-200"
            >
              See How It Works
            </button>
          </div>

          {/* Social Proof */}
          <div className="text-sm text-muted-foreground">
            <p className="mb-3">✓ Used by homeowners across Accra, Kumasi & Takoradi</p>
          </div>
        </div>

        {/* Right Content - iPhone Mockup */}
        <div className="flex-1 flex justify-center items-center w-full relative">
          
          {/* iPhone Mockup */}
          <div className="relative z-10 w-full max-w-sm">
            <Image
              src="/f4-portrait.png"
              alt="PowerCalc GH app showing your ₵100 will last 6 days"
              width={280}
              height={600}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </main>

      {/* Social Proof Strip */}
      <section className="bg-secondary/30 border-y border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <p className="text-center text-sm font-medium text-muted-foreground mb-6">
            Used by homeowners across Accra, Kumasi & Takoradi
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
              <span className="text-lg">⚡</span>
              <span className="font-medium">25+ appliances</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
              <span className="text-lg">📊</span>
              <span className="font-medium">3 tariff types</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border">
              <span className="text-lg">🇬🇭</span>
              <span className="font-medium">Ghana only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              Why PowerCalc GH?
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built specifically for Ghana with real data and real appliance defaults.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {/* Feature 1 */}
            <div className="flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl font-bold text-accent">1</div>
                <h4 className="font-serif text-xl font-bold text-accent">
                  Know Before It Runs Out
                </h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                See exactly how many days and hours your ₵50, ₵100, or ₵200 will last based on your real appliances.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl font-bold text-accent">2</div>
                <h4 className="font-serif text-xl font-bold text-accent">
                  25+ Ghana Appliances
                </h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Fridge, AC, fan, rice cooker, water pump — all with Ghana-realistic defaults, not Western ones.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl font-bold text-accent">3</div>
                <h4 className="font-serif text-xl font-bold text-accent">
                  Which Appliance Costs Most?
                </h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                A daily cost breakdown shows you exactly where your units are going — and how many days you gain by switching off.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl font-bold text-accent">4</div>
                <h4 className="font-serif text-xl font-bold text-accent">
                  Always Accurate
                </h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                PURC-approved tariff rates updated every quarter after each AAF adjustment. Lifeline and Residential supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to understand your unit consumption.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-3xl font-bold mb-6">
                1
              </div>
              <h4 className="font-serif text-xl font-bold mb-3">
                Enter your credit
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Type how much you topped up — ₵20, ₵50, ₵100, or any amount. Quick-tap buttons for common amounts.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-3xl font-bold mb-6">
                2
              </div>
              <h4 className="font-serif text-xl font-bold mb-3">
                Tap your appliances
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Select the appliances you use at home. Adjust hours per day with a simple slider. Change quantity.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-3xl font-bold mb-6">
                3
              </div>
              <h4 className="font-serif text-xl font-bold mb-3">
                See your answer
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Instantly see how long your credit lasts, what each appliance costs per day, and which one to switch off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <h2 className="font-serif text-lg font-bold text-accent">
              PowerCalc GH
            </h2>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacy
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms
              </Link>
              <span>·</span>
              <Link href="/support" className="hover:text-accent transition-colors">
                Support
              </Link>
            </div>
            <p className="text-sm text-muted-foreground text-center sm:text-right">
              © 2026 PowerCalc GH. Built in Ghana 🇬🇭
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-border text-center text-xs text-muted-foreground">
            Tariff data sourced from PURC Ghana. Not affiliated with ECG or PURC.
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import Link from 'next/link';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-4 sm:px-8 py-6 border-b border-border">
        <Link href="/" className="font-serif text-2xl font-bold text-accent hover:opacity-80 transition">
          PowerCalc GH
        </Link>
        <div className="flex gap-4 items-center text-sm">
          <Link href="/privacy" className="text-accent font-semibold">
            Privacy
          </Link>
          <Link href="/terms" className="text-muted-foreground hover:text-foreground transition">
            Terms
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH is committed to protecting your privacy. This Privacy Policy explains how we handle (or rather, how we do not handle) your personal information when you use our electricity unit calculator application. We believe privacy is a fundamental right, and our approach is simple: we do not collect, store, or transmit your data.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">1. What Data We Collect</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH collects and stores absolutely no personal data. We do not collect:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2 mt-4">
              <li>Your name, email, or phone number</li>
              <li>Your location or GPS data</li>
              <li>Your electricity usage history</li>
              <li>Your appliance selections or consumption patterns</li>
              <li>Device identifiers or IP addresses</li>
              <li>Cookies, web beacons, or tracking pixels</li>
              <li>Any information you input into the calculator</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">2. How Your Data Is Processed</h2>
            <p className="text-muted-foreground leading-relaxed">
              All calculations performed by PowerCalc GH occur entirely on your device. When you input your prepaid credit amount, select appliances, or adjust settings, this processing happens locally in the application. No data is sent to our servers, to third parties, or anywhere else. Once you close the application, no record of your calculations is retained unless you choose to save it yourself.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">3. Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH does not integrate with third-party analytics services, advertising networks, or data brokers. We do not use Google Analytics, Firebase, Mixpanel, Facebook Pixel, or any similar tracking tools. The application does not communicate with external servers except when you explicitly choose to visit linked resources (such as PURC Ghana&apos;s official website for tariff information). Any such visits are governed by those websites&apos; own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">4. Your Rights and Control</h2>
            <p className="text-muted-foreground leading-relaxed">
              Because PowerCalc GH does not collect your data, there is nothing for us to store, use, or delete. You have complete control over all information that exists on your device. If you uninstall the application, any local data associated with it is removed. You do not need to contact us to request deletion of your data because we never possessed it in the first place.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">5. Transparency Commitment</h2>
            <p className="text-muted-foreground leading-relaxed">
              We are 100% transparent: PowerCalc GH will never sell, rent, or share your information because we do not collect it. We will not use your data for targeted advertising, behavioral profiling, or any form of surveillance. Our business model is based on providing a useful, free tool—not monetizing your information. If we ever change this approach, we will clearly announce it in a publicly visible manner and provide you with advance notice.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">6. Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              Since PowerCalc GH does not collect or transmit your data, traditional data security measures are not applicable. Your calculations remain on your device, protected only by your device&apos;s own security features. We recommend keeping your device and operating system updated with the latest security patches.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">7. Children&apos;s Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH does not target or knowingly collect information from children under 13. Since we collect no data from anyone, this protection is automatic. Parents and guardians can use the application with confidence knowing that their children&apos;s privacy is fully protected.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">8. Legal Compliance</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH is designed to comply with international privacy regulations including the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and Ghana&apos;s Data Protection Act. Our privacy-by-design approach means we naturally satisfy these regulations without requiring complex consent mechanisms or policy notices—because we collect no personal data.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">9. Updates to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. If we make material changes that affect how we handle your data (though this is unlikely given our current approach), we will notify you by posting the updated policy within the application or on our website. By continuing to use PowerCalc GH after such changes, you agree to the updated policy.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">10. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us at: contact@powercalcgh.app
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We are committed to maintaining the highest standards of privacy protection. Thank you for trusting PowerCalc GH with your electricity planning.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">Acknowledgment</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH uses publicly available electricity tariff data from the Public Utilities Regulatory Commission (PURC) Ghana. We do not collect, store, or share any information about which users access tariff data or how they use it.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <strong>Summary:</strong> PowerCalc GH respects your privacy completely. We collect no data, track no behavior, and monetize no information. Your electricity planning remains private to you.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-4 sm:px-8 py-8 text-center text-sm text-muted-foreground mt-16">
        <p>&copy; 2026 PowerCalc GH. All rights reserved.</p>
      </footer>
    </div>
  );
}

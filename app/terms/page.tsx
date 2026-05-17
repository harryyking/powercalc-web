'use client';

import Link from 'next/link';

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-4 sm:px-8 py-6 border-b border-border">
        <Link href="/" className="font-serif text-2xl font-bold text-accent hover:opacity-80 transition">
          PowerCalc GH
        </Link>
        <div className="flex gap-4 items-center text-sm">
          <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition">
            Privacy
          </Link>
          <Link href="/terms" className="text-accent font-semibold">
            Terms
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold mb-2">Terms and Conditions</h1>
        <p className="text-muted-foreground mb-12">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">1. Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing, downloading, or using PowerCalc GH, you accept and agree to be bound by these Terms and Conditions. PowerCalc GH is a free tool designed to help you calculate how long your prepaid electricity units will last based on your appliance usage in Ghana. If you do not agree to these terms, please do not use the application.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">2. Use License</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We grant you a personal, non-exclusive, non-transferable, revocable license to use PowerCalc GH for your own private, non-commercial purposes. You may not:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
              <li>Modify, copy, or create derivative works of the application</li>
              <li>Reverse engineer, decompile, or attempt to extract the source code</li>
              <li>Distribute, sell, or commercially exploit any part of the application</li>
              <li>Use the application for any unlawful purpose or in violation of applicable laws</li>
              <li>Remove or alter any copyright, trademark, or proprietary notices</li>
              <li>Attempt to gain unauthorized access to the application or its systems</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">3. No Data Collection</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH does not collect, store, or transmit any of your personal data. All calculations are performed locally on your device. We do not track your electricity usage, appliance selections, or any other information you input into the application. Your data remains entirely private and under your control.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">4. Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH and all content are provided &quot;as is&quot; and &quot;as available.&quot; We make no warranties, express or implied, regarding the accuracy, completeness, or reliability of any calculations. The application is intended as a general estimation tool only. Actual electricity consumption may vary based on factors including appliance age, condition, settings, and usage patterns.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">5. Limitations of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the fullest extent permitted by law, PowerCalc GH and its developers shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the application. This includes any loss of data, revenue, or financial benefit resulting from reliance on the calculations provided. The estimates generated are for informational purposes only and should not be used as a substitute for official electricity bills or meter readings.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">6. Accuracy of Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              We strive to provide accurate appliance wattage data and calculation methods. However, the application may contain occasional technical errors or outdated information. Electricity tariffs in Ghana change frequently, and your actual costs may differ from our estimates. PowerCalc GH reserves the right to update or change content at any time without notice.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">7. Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH may contain links to external websites, including the Public Utilities Regulatory Commission (PURC) Ghana for tariff information. We are not responsible for the content, accuracy, or availability of any linked third-party sites. Use of any linked website is at your own risk, and we recommend reviewing their privacy policies and terms of service independently.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">8. Modifications to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH may revise these Terms and Conditions at any time. Changes will be effective immediately upon posting to the application. By continuing to use the application after changes are posted, you agree to the updated terms. We encourage you to review these terms periodically.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">9. User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed">
              You are responsible for using PowerCalc GH in a lawful and appropriate manner. Since all processing occurs locally on your device, you have full control over your data. You agree not to use the application to cause harm, infringe on copyrights, or interfere with others&apos; access to the service.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">10. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms and Conditions are governed by and construed in accordance with the laws of Ghana. Any disputes arising from your use of PowerCalc GH shall be subject to the exclusive jurisdiction of the courts of Ghana.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">11. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms and Conditions, please contact us at: contact@powercalcgh.app
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4 text-accent">12. Acknowledgment</h2>
            <p className="text-muted-foreground leading-relaxed">
              PowerCalc GH uses electricity tariff data from the Public Utilities Regulatory Commission (PURC) Ghana. We acknowledge and thank PURC for providing this publicly available information, which helps us serve Ghana&apos;s electricity consumers better.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            By using PowerCalc GH, you acknowledge that you have read and agree to these Terms and Conditions.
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

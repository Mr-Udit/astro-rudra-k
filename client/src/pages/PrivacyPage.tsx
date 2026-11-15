import { Shield, Mail, Phone, MapPin, Database, Cookie, CreditCard, Video } from 'lucide-react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { LEGAL_CONTACT_EMAIL } from '@/lib/config';
import ConstellationBg from '@/components/ui-custom/ConstellationBg';

export default function PrivacyPage() {
  useDocumentTitle('Privacy Policy');

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <ConstellationBg starCount={30} opacity={0.08} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Draft Notice */}
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-amber-800">Draft, pending legal review</p>
              <p className="text-sm text-amber-700">
                This document is a draft and has not been reviewed by legal counsel.
                It does not constitute legal advice.
              </p>
            </div>
          </div>
        </div>

        <h1 className="font-serif text-4xl font-bold text-primary mb-8">Privacy Policy</h1>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground mb-4">
            We collect information you provide directly when you use our astrology consultation platform:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Contact details:</strong> Name, email address, phone number</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Birth details:</strong> Date of birth, time of birth, place of birth (required for astrological chart calculation)</span>
            </li>
            <li className="flex items-start gap-3">
              <Database className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Account data:</strong> Username, password (hashed), profile information</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Payment data:</strong> Processed by Razorpay; we store only transaction IDs, amounts, and status — not full card details</span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Consultation data:</strong> Session metadata (date, time, duration, type) and any notes you or the astrologer add</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">2. How We Use Your Information</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Create and manage your account</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Match you with astrologers and process bookings</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Generate astrological charts and provide consultation services</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Process payments securely through Razorpay</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Deliver live consultations via Jitsi</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Send service-related communications (booking confirmations, reminders, OTPs)</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Comply with legal obligations and enforce our terms</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">3. Cookies and Similar Technologies</h2>
          <p className="text-muted-foreground mb-4">
            We use cookies and similar technologies for essential functionality:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Cookie className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Authentication cookies (HttpOnly, Secure, SameSite):</strong> Store JWT tokens for login sessions. Two types: a long-lived <code>auth</code> token (7 days) for full access, and a short-lived <code>profile</code> token (15 minutes) for incomplete profiles.</span>
            </li>
            <li className="flex items-start gap-3">
              <Cookie className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>CSRF protection:</strong> A custom header <code>X-Requested-With: XMLHttpRequest</code> is required for state-changing requests to prevent cross-site request forgery.</span>
            </li>
            <li className="flex items-start gap-3">
              <Cookie className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>We do not use third-party analytics or advertising cookies.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">4. Data Sharing and Disclosure</h2>
          <p className="text-muted-foreground mb-4">
            We do not sell your personal data. We share data only as follows:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Astrologers:</strong> Your name, birth details, and consultation notes are shared with the astrologer you book.</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Payment processor (Razorpay):</strong> Transaction amount, currency, and minimal identifiers for payment processing.</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Video provider (Jitsi/8x8.vc):</strong> Participant name and JWT for joining consultation rooms.</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Legal compliance:</strong> When required by law or to protect rights and safety.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">5. Data Retention</h2>
          <p className="text-muted-foreground mb-4">
            We retain your data for as long as your account is active and for a reasonable period thereafter to comply with legal obligations, resolve disputes, and enforce agreements. You may request account deletion, which will remove personal data except where retention is required by law.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">6. Your Rights</h2>
          <p className="text-muted-foreground mb-4">
            Depending on your jurisdiction, you may have rights to:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Access, correct, or delete your personal data</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Object to or restrict processing</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Data portability</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Withdraw consent where processing is based on consent</span>
            </li>
          </ul>
          <p className="text-muted-foreground mt-4">
            To exercise these rights, contact us at <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-primary underline hover:text-primary/80">{LEGAL_CONTACT_EMAIL}</a>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">7. Security</h2>
          <p className="text-muted-foreground mb-4">
            We implement reasonable technical and organizational measures to protect your data, including:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>HTTPS encryption for all traffic</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>HttpOnly, Secure, SameSite cookies for authentication</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Rate limiting and input validation on all endpoints</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>JWT tokens with short expiry and server-side blacklist on logout</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">8. Changes to This Policy</h2>
          <p className="text-muted-foreground mb-4">
            We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised effective date. Continued use of the platform after changes constitutes acceptance.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">9. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about this Privacy Policy or our data practices, contact:
          </p>
          <p className="text-muted-foreground">
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-primary underline hover:text-primary/80">{LEGAL_CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
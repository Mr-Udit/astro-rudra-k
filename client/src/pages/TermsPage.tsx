import { Shield, FileText, User, CreditCard, Video, AlertCircle } from 'lucide-react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { LEGAL_CONTACT_EMAIL } from '@/lib/config';
import ConstellationBg from '@/components/ui-custom/ConstellationBg';

export default function TermsPage() {
  useDocumentTitle('Terms of Service');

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

        <h1 className="font-serif text-4xl font-bold text-primary mb-8">Terms of Service</h1>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing or using this astrology consultation platform, you agree to be bound by these Terms of Service.
            If you do not agree, do not use the platform.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">2. Services Provided</h2>
          <p className="text-muted-foreground mb-4">
            The platform connects users with verified astrologers for personalized consultations. Services include:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Astrology consultations:</strong> Audio calls, video calls, and chat sessions with verified astrologers</span>
            </li>
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Kundli generation:</strong> Birth chart calculation based on date, time, and place of birth</span>
            </li>
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Booking and scheduling:</strong> Slot selection, rescheduling, and cancellation</span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Live consultations:</strong> Delivered via Jitsi (8x8.vc) with audio, video, and chat modes</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">3. User Accounts</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You must provide accurate registration information and keep credentials confidential.</span>
            </li>
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Accounts are personal and non-transferable. One account per person.</span>
            </li>
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You are responsible for all activity under your account.</span>
            </li>
            <li className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>We may suspend or terminate accounts for violation of these terms.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">4. Bookings and Payments</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Bookings require a confirmed slot with an astrologer. Prices are set by individual astrologers.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Payments are processed securely through Razorpay. We do not store full card details.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Booking confirmation requires successful payment capture. Pending bookings may expire if unpaid.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Platform fees and any applicable discounts are shown at checkout.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">5. Consultation Delivery</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Consultations are delivered via Jitsi (8x8.vc) in audio, video, or chat mode as selected at booking.</span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Joining window opens 10 minutes before the scheduled start time and closes 5 minutes after the scheduled end time.</span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Only the booked user and the assigned astrologer may join. Identity is verified via JWT tokens.</span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Technical issues on either side do not constitute grounds for automatic refund; see Refund Policy.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">6. User Conduct</h2>
          <p className="text-muted-foreground mb-4">
            You agree not to:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Share login credentials or allow unauthorized access to your account</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Record, reproduce, or distribute consultation sessions without consent</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Harass, threaten, or abuse astrologers or platform staff</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Attempt to reverse-engineer, scrape, or interfere with the platform</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Use the platform for illegal or unauthorized purposes</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">7. Intellectual Property</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>All platform content, design, and code are owned by us or our licensors.</span>
            </li>
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Astrologers retain rights to their consultation content; you receive a personal, non-commercial license to the output of your booked sessions.</span>
            </li>
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You grant us a license to use data you submit solely to provide the services.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">8. Disclaimers</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Astrology is for guidance only.</strong> Consultations are not professional legal, medical, financial, or psychological advice. Decisions based on consultations are at your own risk.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>We do not guarantee specific outcomes, predictions, or results from consultations.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>The platform is provided "as is" and "as available" without warranties of any kind.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">9. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-4">
            To the maximum extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages, or for any loss of data, profits, or goodwill arising from your use of the platform.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">10. Termination</h2>
          <p className="text-muted-foreground mb-4">
            We may suspend or terminate your access at any time for breach of these terms. Upon termination, your right to use the platform ceases immediately, but certain provisions (liability, disclaimers, intellectual property) survive.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">11. Changes to Terms</h2>
          <p className="text-muted-foreground mb-4">
            We may modify these Terms at any time. Updated terms will be posted on this page. Continued use after changes constitutes acceptance.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">12. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about these Terms, contact:
          </p>
          <p className="text-muted-foreground">
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-primary underline hover:text-primary/80">{LEGAL_CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
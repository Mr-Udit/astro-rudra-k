import { Shield, RotateCcw, CreditCard, AlertCircle, Clock, User } from 'lucide-react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { LEGAL_CONTACT_EMAIL } from '@/lib/config';
import ConstellationBg from '@/components/ui-custom/ConstellationBg';

export default function RefundPage() {
  useDocumentTitle('Refund Policy');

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

        <h1 className="font-serif text-4xl font-bold text-primary mb-8">Refund Policy</h1>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">1. When Refunds May Be Requested</h2>
          <p className="text-muted-foreground mb-4">
            Refunds are available only when a booking is cancelled. The cancellation and refund request are initiated together:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>User cancellation:</strong> You may cancel a booking before the scheduled time. If you request a refund at cancellation, a refund request is created.</span>
            </li>
            <li className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>Astrologer cancellation:</strong> If the astrologer cancels, you may request a refund of the amount paid.</span>
            </li>
            <li className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span><strong>System cancellation:</strong> Unpaid pending bookings may be auto-cancelled after a timeout; no refund is issued for unpaid bookings.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">2. Admin Approval Required</h2>
          <p className="text-muted-foreground mb-4">
            All refund requests are reviewed by an administrator before any money is returned:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Refund requests enter a <strong>requested</strong> state and are visible to admins.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>An admin reviews the request and may <strong>approve</strong> or <strong>reject</strong> it.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Only <strong>approved</strong> refunds are submitted to Razorpay for processing.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>If rejected, the reason is recorded and communicated to you.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">3. Refund Amount and Limits</h2>
          <p className="text-muted-foreground mb-4">
            The refundable amount cannot exceed the amount actually captured from your payment:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Maximum refund = amount paid minus any refunds already processed for this booking.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Admins may approve a partial refund up to the maximum allowable amount.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Refunds are issued to the original payment method via Razorpay.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">4. Razorpay Processing</h2>
          <p className="text-muted-foreground mb-4">
            Approved refunds are handled through Razorpay:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>We submit the refund to Razorpay with a unique receipt tied to your booking ID.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Razorpay processes the refund asynchronously; we track status via webhooks.</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Refund status progresses: <strong>created</strong> → <strong>processed</strong> (or <strong>failed</strong>).</span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>If Razorpay reports a failure, the request returns to a failed state and can be retried.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">5. Timing and Communication</h2>
          <p className="text-muted-foreground mb-4">
            We do not specify fixed timelines, but the general flow is:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You receive email notification when the admin approves or rejects your refund request.</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Upon Razorpay processing, you receive a second notification (processed or failed).</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Funds typically appear in your account per Razorpay and bank processing times.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">6. Non-Refundable Situations</h2>
          <p className="text-muted-foreground mb-4">
            Refunds are generally not granted in the following cases:
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You joined the consultation and it completed normally.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>You missed the joining window without prior cancellation.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Technical issues on your side (internet, device, browser) that prevent joining.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Disagreement with the astrological guidance provided (consultations are for guidance only).</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>Unpaid pending bookings that expire automatically.</span>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">7. Dispute Resolution</h2>
          <p className="text-muted-foreground mb-4">
            If you believe a refund was wrongly denied or processed incorrectly, contact us at
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-primary underline hover:text-primary/80">{LEGAL_CONTACT_EMAIL}</a>.
            We will review the case and respond.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">8. Changes to This Policy</h2>
          <p className="text-muted-foreground mb-4">
            We may update this Refund Policy from time to time. The updated version will be posted on this page. Continued use of the platform after changes constitutes acceptance.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">9. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about refunds or this policy, contact:
          </p>
          <p className="text-muted-foreground">
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-primary underline hover:text-primary/80">{LEGAL_CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
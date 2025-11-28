import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I book a consultation?",
    answer: "Simply create an account, browse our list of available doctors by specialization, select your preferred doctor and time slot, and book your consultation. You'll receive a confirmation email with all the details."
  },
  {
    question: "What types of consultations are available?",
    answer: "We offer three types of consultations: HD video calls for face-to-face interactions, audio calls for voice-only consultations, and secure chat messaging for text-based consultations. Choose the option that works best for you."
  },
  {
    question: "Are the doctors certified?",
    answer: "Yes, all doctors on HealthConnect are fully licensed, certified professionals. We verify credentials, licenses, and certifications before onboarding any healthcare provider to ensure you receive quality care."
  },
  {
    question: "Is my medical information secure?",
    answer: "Absolutely. We use end-to-end encryption for all consultations and follow HIPAA compliance standards. Your medical records and personal information are stored securely and never shared without your explicit consent."
  },
  {
    question: "Can I get prescriptions through the platform?",
    answer: "Yes, if your doctor determines a prescription is necessary, they can issue digital prescriptions that you can download or have sent directly to your preferred pharmacy."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept mobile money (MTN, AirtelTigo), credit/debit cards through Paystack, and offer subscription plans for regular users. Payment is secure and processed only after you confirm your booking."
  },
  {
    question: "What if I need to cancel or reschedule?",
    answer: "You can cancel or reschedule appointments up to 2 hours before the scheduled time through your patient dashboard. Cancellations made within 2 hours may be subject to a cancellation fee."
  },
  {
    question: "Is 24/7 service really available?",
    answer: "Yes! We have doctors available around the clock for urgent consultations. While you can book specific appointments during regular hours, our emergency consultation service is always available."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our telemedicine platform.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

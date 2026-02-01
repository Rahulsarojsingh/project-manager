import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is buildcontrol?',
    answer: 'buildcontrol is a comprehensive construction management application that helps builders, contractors, and engineers manage their projects efficiently. It offers features like daily work tracking, inventory management, payment tracking, and real-time team synchronization.',
  },
  {
    question: 'Is buildcontrol available on mobile devices?',
    answer: 'Yes! buildcontrol is available on iOS (App Store), Android (Google Play), and Web browsers. Your data syncs seamlessly across all platforms.',
  },
  {
    question: 'How secure is my project data?',
    answer: 'We use enterprise-grade encryption for all data storage and transmission. Your data is backed up on secure cloud servers with role-based access controls to ensure only authorized team members can access sensitive information.',
  },
  {
    question: 'Can I manage multiple projects?',
    answer: 'Absolutely! buildcontrol is designed for multi-project management. You can easily switch between projects, assign team members, and track progress across all your construction sites.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes, we offer a free trial so you can experience all the features of buildcontrol before committing. Sign up today and transform the way you manage construction projects.',
  },
  {
    question: 'How do I get support?',
    answer: 'Our support team is available Monday to Saturday, 10:30 AM to 6:00 PM. You can reach us via email, phone, or through the in-app chat feature.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="help" className="section-padding section-accent">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about buildcontrol
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-primary">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-muted-foreground animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

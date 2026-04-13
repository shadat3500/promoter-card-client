import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What exactly is a PromoterCard?",
    answer: "A PromoterCard is a premium custom NFC card that opens a branded landing page when tapped against any smartphone. No app download required — it just works. Your landing page can include guest list signups, event details, prize games, review requests, social links, and more.",
  },
  {
    question: "How does the NFC tap technology work?",
    answer: "NFC (Near Field Communication) is built into all modern smartphones. When someone taps their phone on your PromoterCard, it instantly opens your custom landing page in their browser. It's the same technology used for contactless payments — fast, reliable, and familiar to users.",
  },
  {
    question: "Do customers need to download an app?",
    answer: "No, that's the beauty of it. The landing page opens directly in the customer's web browser — no app downloads, no QR code scanning, no friction. Just tap and go.",
  },
  {
    question: "Can I update my landing page after I receive my card?",
    answer: "Yes! Your landing page is fully editable anytime through your PromoterCard assistant. Just email or chat via WhatsApp to change events, update prizes, swap images, adjust copy — the card stays the same, but your content can evolve.",
  },
  {
    question: "How do the prize games work?",
    answer: "You can add interactive games like Spin the Wheel, Roll the Dice, or Scratch Cards to your landing page. Customers play for prizes you define — free gifts, VIP access, discounts, etc. It creates memorable engagement and drives repeat visits.",
  },
  {
    question: "What analytics do I get?",
    answer: "Track total taps, unique visitors, guest list signups, game plays, prize redemptions, review clicks, and conversion rates. Pro and Venue plans include detailed analytics dashboards with exportable data.",
  },
  {
    question: "How long does shipping take?",
    answer: "Cards are custom printed and typically ship within 5-7 business days. Standard shipping takes 3-5 days domestically, 7-14 days internationally. Express shipping is available at checkout.",
  },
  {
    question: "Can I order cards for my whole promotion team?",
    answer: "Absolutely. Our Venue/Agency plan includes 10 cards with a team analytics dashboard so you can track performance across all your promoters. Need more? Contact us for custom Enterprise solutions.",
  },
  {
    question: "What if my card gets lost or damaged?",
    answer: "Replacement cards are available at a discounted rate. Your landing page and all data remain safe in your dashboard — just link a new card when it arrives.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding relative overflow-hidden bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-300/20 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            <span className="text-slate-800">Common </span>
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
            Everything you need to know about PromoterCard. Can't find what you're looking for? Reach out to our team.
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg shadow-orange-500/5 border transition-all duration-300 ${
                openIndex === index ? "border-orange-400" : "border-orange-100"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h4 className="font-semibold text-slate-800 pr-8">{faq.question}</h4>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  openIndex === index ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" : "bg-orange-100 text-orange-500"
                }`}>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-96" : "max-h-0"
              }`}>
                <div className="px-6 pb-6">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

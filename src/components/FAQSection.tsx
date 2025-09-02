import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "মধু কতদিন সংরক্ষণ করা যাবে?",
      answer: "আমাদের খাঁটি মধু সঠিক ভাবে সংরক্ষণ করলে ২-৩ বছর পর্যন্ত ব্যবহার করা যাবে। ঠান্ডা ও শুকনো জায়গায় রাখুন।"
    },
    {
      question: "ল্যাবে টেস্ট করা হয়েছে কি?",
      answer: "হ্যাঁ, আমাদের সকল মধু বাংলাদেশ স্ট্যান্ডার্ড টেস্টিং ইনস্টিটিউট (BSTI) অনুমোদিত ল্যাবে টেস্ট করা। সার্টিফিকেট দেখতে চাইলে যোগাযোগ করুন।"
    },
    {
      question: "কি কোনো রিটার্ন পলিসি আছে?",
      answer: "অবশ্যই! আমাদের ১০০% মানি ব্যাক গ্যারান্টি আছে। পণ্য পছন্দ না হলে ৭ দিনের মধ্যে ফেরত দিতে পারবেন।"
    },
    {
      question: "কিভাবে অর্ডার করবো?",
      answer: "অর্ডার করতে উপরের যেকোনো 'অর্ডার করুন' বাটনে ক্লিক করুন। অথবা আমাদের হটলাইনে কল করুন: ০১৭০০-০০০০০০"
    },
    {
      question: "ডেলিভারি কত দিনে হবে?",
      answer: "ঢাকার ভিতরে ২৪ ঘন্টা এবং ঢাকার বাইরে ২-৩ দিনের মধ্যে ডেলিভারি হবে। জরুরি ডেলিভারির জন্য আলাদা চার্জ প্রযোজ্য।"
    },
    {
      question: "পেমেন্ট কিভাবে করবো?",
      answer: "ক্যাশ অন ডেলিভারি, বিকাশ, নগদ, রকেট এবং ব্যাংক ট্রান্সফার - সব পদ্ধতিতে পেমেন্ট করতে পারবেন।"
    }
  ];

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-6">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-honey-brown mb-16">
          প্রায়শই জিজ্ঞাসিত প্রশ্ন
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-soft border-2 border-honey-gold/20 overflow-hidden"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-honey-gold/5 transition-colors"
              >
                <h3 className="font-playfair text-lg md:text-xl font-semibold text-honey-brown pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openFAQ === index ? (
                    <ChevronUp className="w-6 h-6 text-honey-gold" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-honey-gold" />
                  )}
                </div>
              </button>
              
              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <div className="border-t border-honey-gold/20 pt-4">
                    <p className="font-sans text-honey-brown/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Final CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-honey-gold to-honey-amber rounded-3xl p-8 max-w-2xl mx-auto shadow-honey">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-honey-brown mb-4">
              এখনও কোনো প্রশ্ন আছে?
            </h3>
            <p className="font-sans text-honey-brown/80 mb-6">
              আমাদের কাস্টমার সার্ভিস টিম ২৪/৭ আপনার সেবায় নিয়োজিত
            </p>
            <Button variant="premium" size="xl" className="mb-4">
              অর্ডার করতে ক্লিক করুন
            </Button>
            <p className="font-sans text-sm text-honey-brown/70">
              হটলাইন: ০১৭০০-০০০০০০ | ইমেইল: info@purehoney.com
            </p>
          </div>
        </div>
      </div>
      
      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/95 backdrop-blur-sm border-t border-honey-gold/20 lg:hidden">
        <Button variant="golden" size="lg" className="w-full">
          অর্ডার করতে ক্লিক করুন
        </Button>
      </div>
    </section>
  );
};

export default FAQSection;
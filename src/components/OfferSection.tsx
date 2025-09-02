import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { useState, useEffect } from "react";

const OfferSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden">
      {/* Animated Honey Drip */}
      <div className="absolute top-0 left-0 w-full">
        <div className="honey-drip-animation h-12 honey-drip opacity-60" />
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 honeycomb-pattern opacity-10" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Main Headline */}
        <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-8 text-shadow-soft">
          আজকের বিশেছ অফার
        </h2>
        
        <div className="bg-honey-gold text-honey-brown rounded-2xl py-4 px-8 inline-block mb-8 text-2xl md:text-3xl font-bold shadow-elegant">
          ১৫% ছাড়!
        </div>
        
        {/* Countdown Timer */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Clock className="w-8 h-8 text-honey-gold" />
            <span className="font-sans text-xl">সময় বাকি:</span>
          </div>
          
          <div className="flex justify-center space-x-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 min-w-20">
              <div className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="font-sans text-sm opacity-80">ঘন্টা</div>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 min-w-20">
              <div className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="font-sans text-sm opacity-80">মিনিট</div>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 min-w-20">
              <div className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div className="font-sans text-sm opacity-80">সেকেন্ড</div>
            </div>
          </div>
        </div>
        
        {/* Subheadline */}
        <p className="font-sans text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          দেশব্যাপী ডেলিভারি, মাত্র ৫০ টাকা। ক্যাশ অন ডেলিভারি সুবিধা।
        </p>
        
        {/* CTA Button */}
        <Button 
          variant="hero" 
          size="xl" 
          className="bg-honey-gold text-honey-brown text-xl px-16 py-6 hover:scale-110 animate-bounce hover:animate-none shadow-2xl"
        >
          এখনই অর্ডার করুন
        </Button>
        
        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="font-playfair text-lg font-bold mb-2">ফ্রি ডেলিভারি</div>
            <div className="font-sans text-sm opacity-90">১০০০+ টাকার অর্ডারে</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="font-playfair text-lg font-bold mb-2">ক্যাশ অন ডেলিভারি</div>
            <div className="font-sans text-sm opacity-90">হাতে পেয়ে টাকা দিন</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="font-playfair text-lg font-bold mb-2">মানি ব্যাক</div>
            <div className="font-sans text-sm opacity-90">১০০% গ্যারান্টি</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
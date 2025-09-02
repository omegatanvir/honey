import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-honeycomb.jpg";
import honeyJar from "@/assets/honey-jar.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Golden Gradient Overlay */}
      <div className="absolute inset-0 z-10 hero-gradient" />
      
      {/* Main Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white text-shadow-soft mb-6 leading-tight">
          বিশুদ্ধ প্রাকৃতিক মধু – প্রকৃতির স্বাদ, আপনার টেবিলে
        </h1>
        
        <p className="font-sans text-xl md:text-2xl text-white/90 italic mb-8 max-w-2xl mx-auto leading-relaxed">
          কেমিক্যাল মুক্ত, মৌচাক থেকে সরাসরি সংগ্রহকৃত অর্গানিক মধু
        </p>
        
        <Button variant="hero" size="xl" className="animate-pulse hover:animate-none">
          এখনই অর্ডার করুন
        </Button>
      </div>
      
      {/* Floating Jar */}
      <div className="absolute bottom-8 right-8 z-30 hidden lg:block">
        <img 
          src={honeyJar} 
          alt="Pure Natural Honey Jar" 
          className="w-32 h-32 floating-animation drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;
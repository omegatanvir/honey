import { CheckCircle } from "lucide-react";
import honeyJar from "@/assets/honey-jar.png";

const ProductIntroSection = () => {
  const features = [
    "মৌচাক থেকে সংগ্রহ",
    "কোনো চিনি মেশানো হয়নি", 
    "ল্যাব টেস্টেড",
    "১০০% অর্গানিক"
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Diagonal Honey Drip */}
      <div className="absolute top-0 left-0 w-full h-32 honey-drip transform -skew-y-2 origin-top-left scale-110" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Product Image */}
          <div className="relative">
            <div className="honeycomb-pattern absolute inset-0 rounded-3xl opacity-20" />
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-elegant">
              <img 
                src={honeyJar} 
                alt="Premium Honey Jar" 
                className="w-full max-w-md mx-auto floating-animation"
              />
            </div>
          </div>
          
          {/* Right: Content */}
          <div className="space-y-8">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-honey-brown">
              কেন আমাদের মধু আলাদা?
            </h2>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4 group">
                  <div className="bg-honey-green rounded-full p-2 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-sans text-lg text-honey-brown font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductIntroSection;
import { ArrowRight, Coffee, Milk, Sandwich, Pill } from "lucide-react";

const UsageSection = () => {
  const usageSteps = [
    {
      icon: Coffee,
      title: "গরম পানির সাথে",
      description: "সকালে খালি পেটে"
    },
    {
      icon: Milk,
      title: "দুধ বা লেবুর সাথে",
      description: "স্বাস্থ্যকর পানীয়"
    },
    {
      icon: Sandwich,
      title: "নাস্তার রুটিতে",
      description: "সুস্বাদু প্রাতরাশ"
    },
    {
      icon: Pill,
      title: "ভেষজ ওষুধে",
      description: "প্রাকৃতিক চিকিৎসা"
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Flowing Honey Border */}
      <div className="absolute top-0 left-0 w-full h-8 honey-drip" />
      
      <div className="container mx-auto px-6">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-honey-brown mb-16">
          কীভাবে মধু খাবেন?
        </h2>
        
        <div className="max-w-6xl mx-auto">
          {/* Desktop Horizontal Flow */}
          <div className="hidden lg:flex items-center justify-between">
            {usageSteps.map((step, index) => (
              <div key={index} className="flex items-center">
                {/* Step */}
                <div className="text-center group">
                  <div className="relative mb-6">
                    {/* Honey Drop Background */}
                    <div className="w-24 h-24 bg-honey-gold rounded-full flex items-center justify-center shadow-honey group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-12 h-12 text-honey-brown" />
                    </div>
                    
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-honey-green rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-playfair text-xl font-semibold text-honey-brown mb-2">
                    {step.title}
                  </h3>
                  <p className="font-sans text-honey-brown/70 text-sm max-w-32">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow */}
                {index < usageSteps.length - 1 && (
                  <ArrowRight className="w-8 h-8 text-honey-gold mx-8 animate-pulse" />
                )}
              </div>
            ))}
          </div>
          
          {/* Mobile Vertical Flow */}
          <div className="lg:hidden space-y-8">
            {usageSteps.map((step, index) => (
              <div key={index} className="flex items-center space-x-6">
                {/* Step Icon */}
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-honey-gold rounded-full flex items-center justify-center shadow-honey">
                    <step.icon className="w-8 h-8 text-honey-brown" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-honey-green rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{index + 1}</span>
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-honey-brown mb-1">
                    {step.title}
                  </h3>
                  <p className="font-sans text-honey-brown/70 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UsageSection;
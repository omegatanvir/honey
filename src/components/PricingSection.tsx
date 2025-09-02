import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import honeyJar from "@/assets/honey-jar.png";

const PricingSection = () => {
  const packages = [
    {
      size: "500gm Jar",
      price: "650",
      originalPrice: "750",
      discount: "100 টাকা ছাড়",
      popular: false,
      features: ["১০০% খাঁটি মধু", "ল্যাব টেস্টেড", "ফ্রি ডেলিভারি"]
    },
    {
      size: "1kg Jar",
      price: "1200",
      originalPrice: "1350", 
      discount: "150 টাকা ছাড়",
      popular: true,
      features: ["১০০% খাঁটি মধু", "ল্যাব টেস্টেড", "ফ্রি ডেলিভারি", "বেস্ট ভ্যালু"]
    },
    {
      size: "Family Pack (2.5kg)",
      price: "2800",
      originalPrice: "3100",
      discount: "300 টাকা ছাড়",
      popular: false,
      features: ["১০০% খাঁটি মধু", "ল্যাব টেস্টেড", "ফ্রি ডেলিভারি", "বাল্ক ডিসকাউন্ট"]
    }
  ];

  return (
    <section className="py-20 cream-gradient relative overflow-hidden">
      {/* Honeycomb Shadow Background */}
      <div className="absolute inset-0 honeycomb-pattern opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-honey-brown mb-16">
          প্রিমিয়াম প্যাকেজ
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-3xl shadow-elegant hover:shadow-honey transition-all duration-300 overflow-hidden group ${
                pkg.popular ? 'scale-105 border-2 border-honey-gold' : 'hover:scale-105'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-honey-green text-white font-semibold px-3 py-1">
                    সবচেয়ে জনপ্রিয়
                  </Badge>
                </div>
              )}
              
              {/* Floating Honey Jar */}
              <div className="absolute -top-8 right-4">
                <img 
                  src={honeyJar} 
                  alt="Honey Jar" 
                  className="w-16 h-16 floating-animation drop-shadow-lg"
                />
              </div>
              
              <div className="p-8">
                {/* Package Title */}
                <h3 className="font-playfair text-2xl font-bold text-honey-brown mb-2 mt-4">
                  {pkg.size}
                </h3>
                
                {/* Discount Badge */}
                <div className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  {pkg.discount}
                </div>
                
                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline space-x-2">
                    <span className="font-playfair text-4xl font-bold text-honey-brown">
                      ৳{pkg.price}
                    </span>
                    <span className="text-gray-500 line-through text-xl">
                      ৳{pkg.originalPrice}
                    </span>
                  </div>
                </div>
                
                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-honey-gold rounded-full" />
                      <span className="font-sans text-honey-brown/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Button 
                  variant={pkg.popular ? "golden" : "outline-honey"} 
                  size="lg" 
                  className="w-full"
                >
                  এখনই কিনুন
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="font-sans text-honey-brown/70 text-lg">
            সারাদেশে ডেলিভারি • ক্যাশ অন ডেলিভারি • ১০০% মানি ব্যাক গ্যারান্টি
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
import honeyTea from "@/assets/honey-tea.jpg";
import honeyOats from "@/assets/honey-oats.jpg";
import honeySkincare from "@/assets/honey-skincare.jpg";
import honeyLemonWater from "@/assets/honey-lemon-water.jpg";

const BenefitsSection = () => {
  const benefits = [
    {
      title: "ইমিউনিটি বাড়ায়",
      description: "প্রাকৃতিক অ্যান্টিবায়োটিক হিসেবে কাজ করে",
      image: honeyTea,
      alt: "Honey Tea for Immunity"
    },
    {
      title: "শক্তি জোগায়",
      description: "তাৎক্ষণিক এনার্জি প্রদান করে",
      image: honeyOats,
      alt: "Honey with Oats for Energy"
    },
    {
      title: "সৌন্দর্য বৃদ্ধি করে",
      description: "ত্বক ও চুলের যত্নে প্রাকৃতিক সমাধান",
      image: honeySkincare,
      alt: "Honey for Beauty Care"
    },
    {
      title: "হজমে সহায়তা করে",
      description: "পেটের সমস্যা দূর করে ও হজম শক্তি বাড়ায়",
      image: honeyLemonWater,
      alt: "Honey Lemon Water for Digestion"
    }
  ];

  return (
    <section className="py-20 cream-gradient">
      <div className="container mx-auto px-6">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-honey-brown mb-16">
          মধুর উপকারিতা
        </h2>
        
        <div className="space-y-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-cols-2' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative group">
                  <img 
                    src={benefit.image} 
                    alt={benefit.alt}
                    className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-elegant group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-honey-gold/20 rounded-2xl group-hover:bg-honey-gold/10 transition-colors" />
                </div>
              </div>
              
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="inline-block bg-honey-gold text-honey-brown px-4 py-2 rounded-full text-sm font-semibold">
                  উপকারিতা {index + 1}
                </div>
                
                <h3 className="font-playfair text-3xl md:text-4xl font-bold text-honey-brown">
                  {benefit.title}
                </h3>
                
                <p className="font-sans text-xl text-honey-brown/80 leading-relaxed">
                  {benefit.description}
                </p>
                
                <div className="w-16 h-1 bg-honey-gold rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
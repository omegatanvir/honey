import { Star } from "lucide-react";

const SocialProofSection = () => {
  const reviews = [
    {
      name: "রহিমা খাতুন",
      location: "ঢাকা",
      rating: 5,
      text: "অসাধারণ স্বাদ! সত্যিকারের খাঁটি মধু। পরিবারের সবাই খুশি।",
      size: "large"
    },
    {
      name: "মোঃ করিম",
      location: "চট্টগ্রাম", 
      rating: 5,
      text: "দুর্দান্ত গুণমান। ডেলিভারিও দ্রুত।",
      size: "small"
    },
    {
      name: "ফাতেমা বেগম",
      location: "সিলেট",
      rating: 5,
      text: "এতদিন পর খাঁটি মধু পেলাম। স্বাস্থ্যের জন্য খুবই উপকারী।",
      size: "medium"
    },
    {
      name: "জামিল হোসেন",
      location: "রাজশাহী",
      rating: 5,
      text: "চমৎকার প্যাকেজিং এবং অরিজিনাল প্রোডাক্ট।",
      size: "small"
    },
    {
      name: "সালমা আক্তার",
      location: "খুলনা",
      rating: 5,
      text: "বাচ্চারা খুব পছন্দ করেছে। নিয়মিত কিনব।",
      size: "medium"
    },
    {
      name: "রফিক উল্লাহ",
      location: "বরিশাল",
      rating: 5,
      text: "প্রত্যাশার চেয়ে ভালো পণ্য পেয়েছি।",
      size: "large"
    }
  ];

  const stats = [
    { number: "২৫,০০০+", label: "অর্ডার সম্পন্ন" },
    { number: "৪.৯/৫", label: "রেটিং" },
    { number: "৯০%", label: "রিপিট কাস্টমার" }
  ];

  return (
    <section className="py-20 bg-honey-brown text-honey-cream">
      <div className="container mx-auto px-6">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-16 text-honey-gold">
          গ্রাহকদের অভিজ্ঞতা
        </h2>
        
        {/* Masonry Grid Reviews */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mb-16">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 break-inside-avoid ${
                review.size === 'large' ? 'h-48' : 
                review.size === 'medium' ? 'h-36' : 
                'h-28'
              } border border-honey-gold/20 hover:border-honey-gold/50 transition-colors`}
            >
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-honey-gold text-honey-gold" />
                ))}
              </div>
              
              <p className="font-sans text-sm text-honey-cream/90 mb-4 line-clamp-3">
                "{review.text}"
              </p>
              
              <div className="mt-auto">
                <p className="font-sans font-semibold text-honey-gold text-sm">
                  {review.name}
                </p>
                <p className="font-sans text-xs text-honey-cream/70">
                  {review.location}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats Counter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-honey-gold/20 rounded-2xl p-8 border border-honey-gold/30">
                <h3 className="font-playfair text-4xl md:text-5xl font-bold text-honey-gold mb-2">
                  {stat.number}
                </h3>
                <p className="font-sans text-lg text-honey-cream/90">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
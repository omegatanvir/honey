import { Check, X } from "lucide-react";

const ComparisonSection = () => {
  const comparisons = [
    {
      feature: "১০০% বিশুদ্ধ",
      ours: true,
      others: false
    },
    {
      feature: "সরাসরি মৌচাক থেকে",
      ours: true,
      others: false
    },
    {
      feature: "ল্যাব টেস্টেড",
      ours: true,
      others: false
    },
    {
      feature: "কোনো চিনি মিশ্রণ নেই",
      ours: true,
      others: false
    },
    {
      feature: "প্রাকৃতিক স্বাদ",
      ours: true,
      others: false
    },
    {
      feature: "গুণমান নিশ্চয়তা",
      ours: true,
      others: false
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Honeycomb Background Pattern */}
      <div className="absolute inset-0 honeycomb-pattern opacity-5" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-honey-brown mb-16">
          তুলনামূলক বিশ্লেষণ
        </h2>
        
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-elegant overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-honey-gold">
            <div className="p-6">
              <h3 className="font-playfair text-xl font-bold text-honey-brown text-center">
                বৈশিষ্ট্য
              </h3>
            </div>
            <div className="p-6 bg-honey-green">
              <h3 className="font-playfair text-xl font-bold text-white text-center">
                আমাদের মধু
              </h3>
            </div>
            <div className="p-6 bg-red-500">
              <h3 className="font-playfair text-xl font-bold text-white text-center">
                সাধারণ মধু
              </h3>
            </div>
          </div>
          
          {/* Comparison Rows */}
          {comparisons.map((item, index) => (
            <div 
              key={index}
              className={`grid grid-cols-3 border-b border-gray-100 last:border-b-0 ${
                index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <div className="p-6">
                <span className="font-sans text-honey-brown font-medium">
                  {item.feature}
                </span>
              </div>
              
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-8 h-8 bg-honey-green/20 rounded-full">
                  <Check className="w-5 h-5 text-honey-green" />
                </div>
              </div>
              
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                  <X className="w-5 h-5 text-red-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
import { Upload, Sparkles, Languages } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Image",
    description: "Simply upload any image from your device to get started",
  },
  {
    icon: Sparkles,
    title: "Generate Caption",
    description: "Our AI analyzes the image and creates an accurate caption",
  },
  {
    icon: Languages,
    title: "Translate Caption",
    description: "Instantly translate captions to multiple languages",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-gold">
            How It Works
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Three simple steps to transform your images into multilingual captions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card rounded-2xl p-8 border-2 border-secondary/50 hover:border-secondary transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] h-full">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg glow-pulse">
                  {index + 1}
                </div>
                
                <div className="mb-6 mt-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border-2 border-secondary">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-gradient-gold">{step.title}</h3>
                <p className="text-foreground/70">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-secondary to-primary"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
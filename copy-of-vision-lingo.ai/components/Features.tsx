import { Globe, Zap, Target, Eye } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Translate captions to over 100 languages instantly with high accuracy",
  },
  {
    icon: Zap,
    title: "Real-Time Captioning",
    description: "Get instant captions for your images powered by advanced AI models",
  },
  {
    icon: Target,
    title: "High Accuracy",
    description: "State-of-the-art BLIP model ensures precise and contextual captions",
  },
  {
    icon: Eye,
    title: "Accessibility",
    description: "Make your visual content accessible to everyone, everywhere",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-gold">
            Powerful Features
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Everything you need to make your images speak in any language
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card rounded-2xl p-8 border-2 border-secondary/50 hover:border-secondary transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] h-full group-hover:scale-105">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg glow-pulse">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gradient-gold">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
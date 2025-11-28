import { UserPlus, Search, Calendar, Video } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up in minutes with your email or phone number. It's quick, easy, and secure."
  },
  {
    icon: Search,
    title: "Choose Your Doctor",
    description: "Browse our network of certified doctors by specialization, availability, and ratings."
  },
  {
    icon: Calendar,
    title: "Book Appointment",
    description: "Select your preferred time slot and consultation type - video, audio, or chat."
  },
  {
    icon: Video,
    title: "Start Consultation",
    description: "Connect with your doctor at the scheduled time and receive expert medical care."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting started with HealthConnect is simple. Follow these four easy steps to connect with a doctor.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Connector Line - Hidden on mobile, shown on desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-accent"></div>
                  )}
                  
                  <div className="relative text-center">
                    {/* Step Number */}
                    <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold z-10">
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className="h-24 w-24 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon className="h-12 w-12 text-primary-foreground" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

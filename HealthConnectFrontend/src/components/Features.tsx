import { Video, Clock, Shield, FileText, Calendar, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Video,
    title: "HD Video Consultations",
    description: "Crystal clear video calls with doctors for face-to-face consultations from anywhere.",
    color: "primary"
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Access healthcare professionals round the clock, whenever you need medical advice.",
    color: "accent"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "End-to-end encrypted consultations ensuring your medical data stays confidential.",
    color: "primary"
  },
  {
    icon: FileText,
    title: "Digital Prescriptions",
    description: "Receive electronic prescriptions instantly and access your medical records anytime.",
    color: "accent"
  },
  {
    icon: Calendar,
    title: "Easy Scheduling",
    description: "Book appointments with your preferred doctors at your convenient time slots.",
    color: "primary"
  },
  {
    icon: MessageCircle,
    title: "Instant Messaging",
    description: "Chat with doctors for quick questions and follow-up consultations.",
    color: "accent"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose HealthConnect?
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience modern healthcare with our comprehensive telemedicine platform designed for your convenience and well-being.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 group"
              >
                <div className={`h-12 w-12 rounded-xl bg-${feature.color}-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-6 w-6 text-${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;

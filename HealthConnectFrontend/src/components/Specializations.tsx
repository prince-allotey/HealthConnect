import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Brain, 
  Baby, 
  Bone, 
  Eye, 
  Stethoscope,
  Activity,
  Users,
  Dumbbell
} from "lucide-react";

const specializations = [
  {
    icon: Heart,
    name: "Cardiology",
    doctors: 45,
    description: "Heart and cardiovascular care"
  },
  {
    icon: Brain,
    name: "Neurology",
    doctors: 38,
    description: "Brain and nervous system"
  },
  {
    icon: Baby,
    name: "Pediatrics",
    doctors: 52,
    description: "Children's healthcare"
  },
  {
    icon: Bone,
    name: "Orthopedics",
    doctors: 41,
    description: "Bones and joints"
  },
  {
    icon: Eye,
    name: "Ophthalmology",
    doctors: 29,
    description: "Eye care specialists"
  },
  {
    icon: Stethoscope,
    name: "General Practice",
    doctors: 87,
    description: "Primary care physicians"
  },
  {
    icon: Activity,
    name: "Internal Medicine",
    doctors: 64,
    description: "Adult healthcare"
  },
  {
    icon: Users,
    name: "Dermatology",
    doctors: 33,
    description: "Skin care experts"
  },
  {
    icon: Dumbbell,
    name: "Physiotherapy",
    doctors: 27,
    description: "Physical rehabilitation"
  }
];

const Specializations = () => {
  return (
    <section id="specializations" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Your Specialist
          </h2>
          <p className="text-lg text-muted-foreground">
            Connect with certified doctors across multiple specializations, all available at your convenience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specializations.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 group cursor-pointer"
              >
                <div className="h-16 w-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {spec.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {spec.description}
                </p>
                <div className="text-sm font-medium text-primary">
                  {spec.doctors} Doctors Available
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            View All Specializations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Specializations;

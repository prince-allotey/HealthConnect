import { Button } from "@/components/ui/button";
import { Video, MessageSquare, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-doctor.jpg";

const Hero = () => {
  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Quality Healthcare
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                At Your Fingertips
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Connect with certified doctors instantly through video, audio, or chat consultations. 
              Get expert medical advice from the comfort of your home.
            </p>
            
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-primary-light px-4 py-2 rounded-full">
                <Video className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Video Consultations</span>
              </div>
              <div className="flex items-center gap-2 bg-accent-light px-4 py-2 rounded-full">
                <MessageSquare className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">Instant Chat</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                <Calendar className="h-4 w-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Easy Booking</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="text-base" onClick={() => window.location.href = "/auth"}>
                Book Consultation
              </Button>
              <Button size="lg" variant="outline" className="text-base" onClick={() => window.location.href = "/doctors"}>
                Browse Doctors
              </Button>
              <Button size="lg" variant="secondary" className="text-base" onClick={() => window.location.href = "/doctor/auth"}>
                Join as Doctor
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-6">
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Verified Doctors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">10k+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Availability</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src={heroImage}
                alt="Doctor consultation"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-lg border border-border">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-success flex items-center justify-center">
                  <svg className="h-6 w-6 text-success-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Secure & Private</div>
                  <div className="text-sm text-muted-foreground">HIPAA Compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

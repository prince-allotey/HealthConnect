import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Stethoscope } from "lucide-react";
import { doctorAuthAPI } from "@/lib/api";
import { z } from "zod";

const doctorSignUpSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
  phone: z.string().min(10, "Valid phone number required"),
  specialization: z.string().min(2, "Specialization is required"),
  licenseNumber: z.string().min(5, "License number is required"),
  consultationFee: z.number().min(1, "Consultation fee must be greater than 0"),
  bio: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const doctorSignInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

const DoctorAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, setAuthUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    if (user && user.role === 'doctor') {
      navigate("/doctor/dashboard");
    } else if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleDoctorSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
      phone: formData.get("phone") as string,
      specialization: formData.get("specialization") as string,
      licenseNumber: formData.get("licenseNumber") as string,
      consultationFee: parseFloat(formData.get("consultationFee") as string),
      bio: formData.get("bio") as string,
    };

    try {
      doctorSignUpSchema.parse(data);

      const response = await doctorAuthAPI.register({
        name: data.name,
        email: data.email,
        password: data.password,
        password_confirmation: data.confirmPassword,
        phone: data.phone,
        specialization: data.specialization,
        license_number: data.licenseNumber,
        consultation_fee: data.consultationFee,
        bio: data.bio,
      });

      toast({
        title: "Registration Submitted!",
        description: response.data.message,
      });
      
      setActiveTab("signin");
    } catch (error: any) {
      console.error("Doctor sign up error:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || error.message || "Failed to register. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDoctorSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      email: formData.get("email") as string,
      password: formData.get("password") as string
    };

    try {
      doctorSignInSchema.parse(data);

      const response = await doctorAuthAPI.login(data);
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Update auth context state
      setAuthUser(response.data.user);

      toast({
        title: "Welcome back, Doctor!",
        description: "Signed in successfully.",
      });
      
      navigate("/doctor/dashboard");
    } catch (error: any) {
      console.error("Doctor sign in error:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || error.message || "Failed to sign in. Please check your credentials.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero py-12 px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="h-12 w-12 text-primary mr-3" />
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Doctor Portal
            </h1>
          </div>
          <p className="text-muted-foreground">Join HealthConnect as a medical professional</p>
        </div>

        <Card className="p-6">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "signin" | "signup")}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Join as Doctor</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form onSubmit={handleDoctorSignIn} className="space-y-4">
                <div>
                  <Label htmlFor="signin-email">Email</Label>
                  <Input
                    id="signin-email"
                    name="email"
                    type="email"
                    placeholder="doctor@healthconnect.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="signin-password">Password</Label>
                  <Input
                    id="signin-password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign In as Doctor"
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleDoctorSignUp} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      name="name"
                      type="text"
                      placeholder="Dr. John Doe"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="signup-phone">Phone Number</Label>
                    <Input
                      id="signup-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1-555-0123"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-specialization">Specialization</Label>
                    <Input
                      id="signup-specialization"
                      name="specialization"
                      type="text"
                      placeholder="e.g., Cardiology"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="signup-license">Medical License Number</Label>
                    <Input
                      id="signup-license"
                      name="licenseNumber"
                      type="text"
                      placeholder="MD123456"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-fee">Consultation Fee ($)</Label>
                    <Input
                      id="signup-fee"
                      name="consultationFee"
                      type="number"
                      min="1"
                      step="0.01"
                      placeholder="150.00"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="signup-bio">Professional Bio (Optional)</Label>
                  <Textarea
                    id="signup-bio"
                    name="bio"
                    placeholder="Brief description of your experience and expertise..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                    <Input
                      id="signup-confirm-password"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Your account will be reviewed and verified by our admin team before activation. 
                    You'll receive an email notification once approved.
                  </p>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    "Submit Doctor Application"
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </Card>

        <div className="text-center mt-4 space-x-4">
          <Button variant="link" onClick={() => navigate("/")}>
            Back to Home
          </Button>
          <Button variant="link" onClick={() => navigate("/auth")}>
            Patient Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DoctorAuth;
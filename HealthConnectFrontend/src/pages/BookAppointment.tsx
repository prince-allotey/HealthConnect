import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { doctorsAPI, appointmentsAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, Calendar, DollarSign, Video, Phone, MessageSquare } from "lucide-react";

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  bio: string;
  consultation_fee: number;
  availability: any;
}

const BookAppointment = () => {
  const navigate = useNavigate();
  const { doctorId } = useParams<{ doctorId: string }>();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    appointment_date: "",
    appointment_time: "",
    communication_mode: "video",
    reason: "",
    notes: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    } else if (user && doctorId) {
      fetchDoctor();
    }
  }, [user, authLoading, navigate, doctorId]);

  const fetchDoctor = async () => {
    try {
      const response = await doctorsAPI.get(Number(doctorId));
      setDoctor(response.data);
    } catch (error: any) {
      console.error("Error fetching doctor:", error);
      toast({
        title: "Error",
        description: "Failed to load doctor information.",
        variant: "destructive",
      });
      navigate("/doctors");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await appointmentsAPI.create({
        doctor_id: Number(doctorId),
        appointment_date: formData.appointment_date,
        appointment_time: formData.appointment_time,
        communication_mode: formData.communication_mode,
        reason: formData.reason,
        notes: formData.notes,
      });

      toast({
        title: "Success!",
        description: "Your appointment has been booked successfully.",
      });

      navigate("/dashboard");
    } catch (error: any) {
      console.error("Error booking appointment:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to book appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Generate time slots
  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
  ];

  // Get minimum date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Doctor not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/doctors")}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Doctors
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Book Appointment</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Doctor Info */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl font-semibold text-primary">
                  {doctor.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-foreground">{doctor.name}</h2>
                <p className="text-primary font-medium">{doctor.specialization}</p>
                <div className="flex items-center gap-1 mt-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">${doctor.consultation_fee}</span>
                  <span className="text-muted-foreground text-sm">per session</span>
                </div>
              </div>
            </div>

            {doctor.bio && (
              <div className="space-y-2">
                <h3 className="font-semibold">About</h3>
                <p className="text-muted-foreground text-sm">{doctor.bio}</p>
              </div>
            )}
          </Card>

          {/* Booking Form */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Schedule Appointment
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="appointment_date">Date</Label>
                <Input
                  id="appointment_date"
                  type="date"
                  min={minDate}
                  value={formData.appointment_date}
                  onChange={(e) => handleInputChange("appointment_date", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment_time">Time</Label>
                <select
                  id="appointment_time"
                  value={formData.appointment_time}
                  onChange={(e) => handleInputChange("appointment_time", e.target.value)}
                  className="w-full p-2 border border-border rounded-md bg-background"
                  required
                >
                  <option value="">Select a time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="communication_mode">Communication Mode</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    type="button"
                    variant={formData.communication_mode === "video" ? "default" : "outline"}
                    className="flex flex-col gap-2 h-20"
                    onClick={() => handleInputChange("communication_mode", "video")}
                  >
                    <Video className="h-5 w-5" />
                    <span className="text-sm">Video Call</span>
                  </Button>
                  <Button
                    type="button"
                    variant={formData.communication_mode === "audio" ? "default" : "outline"}
                    className="flex flex-col gap-2 h-20"
                    onClick={() => handleInputChange("communication_mode", "audio")}
                  >
                    <Phone className="h-5 w-5" />
                    <span className="text-sm">Audio Call</span>
                  </Button>
                  <Button
                    type="button"
                    variant={formData.communication_mode === "text" ? "default" : "outline"}
                    className="flex flex-col gap-2 h-20"
                    onClick={() => handleInputChange("communication_mode", "text")}
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span className="text-sm">Text Chat</span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                <Input
                  id="reason"
                  placeholder="e.g., Regular checkup, Follow-up, Consultation"
                  value={formData.reason}
                  onChange={(e) => handleInputChange("reason", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional information you'd like the doctor to know..."
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  rows={3}
                />
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Consultation Fee:</span>
                  <span className="text-lg font-semibold">${doctor.consultation_fee}</span>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full gap-2" 
                  disabled={submitting || !formData.appointment_date || !formData.appointment_time}
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Calendar className="h-4 w-4" />
                  )}
                  {submitting ? "Booking..." : "Book Appointment"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default BookAppointment;

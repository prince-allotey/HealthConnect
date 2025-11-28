import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { doctorDashboardAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Loader2, 
  Calendar, 
  Users, 
  DollarSign, 
  Clock, 
  LogOut, 
  Stethoscope,
  Phone,
  Mail,
  MapPin,
  Edit,
  Video,
  MessageSquare
} from "lucide-react";
import NotificationPanel from "@/components/NotificationPanel";
import ChatWindow from "@/components/ChatWindow";

interface DoctorStats {
  today_appointments: number;
  upcoming_appointments: number;
  total_patients: number;
  monthly_earnings: number;
  recent_appointments: Array<{
    id: number;
    user: {
      id: number;
      name: string;
      email: string;
      phone?: string;
    };
    appointment_date: string;
    appointment_time: string;
    communication_mode: string;
    reason: string;
    status: string;
    notes?: string;
  }>;
}

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, loading: authLoading, logout } = useAuth();
  const [stats, setStats] = useState<DoctorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState<{
    appointmentId: number;
    patientName: string;
    communicationMode: string;
  } | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'doctor')) {
      navigate("/doctor/auth");
    } else if (user && user.role === 'doctor') {
      fetchDashboardData();
    }
  }, [user, authLoading, navigate]);

  const fetchDashboardData = async () => {
    try {
      const response = await doctorDashboardAPI.getStats();
      setStats(response.data);
    } catch (error: any) {
      console.error("Error fetching doctor dashboard data:", error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
      toast({
        title: "Signed out",
        description: "You have been signed out successfully.",
      });
      navigate("/doctor/auth");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const updateAppointmentStatus = async (appointmentId: number, status: string) => {
    try {
      await doctorDashboardAPI.updateAppointmentStatus(appointmentId, { status });
      toast({
        title: "Status updated",
        description: "Appointment status has been updated successfully.",
      });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error("Error updating appointment:", error);
      toast({
        title: "Error",
        description: "Failed to update appointment status.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getCommunicationIcon = (mode: string) => {
    switch (mode) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'audio':
        return <Phone className="h-4 w-4" />;
      case 'text':
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <Video className="h-4 w-4" />;
    }
  };

  const getCommunicationLabel = (mode: string) => {
    switch (mode) {
      case 'video':
        return 'Video Call';
      case 'audio':
        return 'Audio Call';
      case 'text':
        return 'Text Chat';
      default:
        return 'Video Call';
    }
  };

  const openChat = (appointmentId: number, patientName: string, communicationMode: string) => {
    setSelectedChat({
      appointmentId,
      patientName,
      communicationMode
    });
  };

  const closeChat = () => {
    setSelectedChat(null);
  };

  const handleStartMeeting = () => {
    // Meeting started - could integrate with external video call service here
    toast({
      title: "Meeting Started",
      description: "Consultation has begun successfully.",
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || user.role !== 'doctor') {
    return null;
  }

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <Stethoscope className="h-8 w-8 text-primary mr-3" />
              <div>
                <h1 className="text-2xl font-bold">Doctor Portal</h1>
                <p className="text-muted-foreground">Welcome, Dr. {user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <NotificationPanel isOpen={false} onClose={() => {}} />
              <Button 
                onClick={handleSignOut} 
                variant="outline" 
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user.name}!
          </h2>
          <p className="text-muted-foreground">
            Manage your appointments and patient consultations
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Clock className="h-8 w-8 text-blue-600" />
              <span className="text-3xl font-bold text-blue-600">{stats?.today_appointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Today</h3>
            <p className="text-sm text-muted-foreground">Appointments</p>
          </Card>

          <Card className="p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="h-8 w-8 text-green-600" />
              <span className="text-3xl font-bold text-green-600">{stats?.upcoming_appointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Upcoming</h3>
            <p className="text-sm text-muted-foreground">This week</p>
          </Card>

          <Card className="p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-8 w-8 text-purple-600" />
              <span className="text-3xl font-bold text-purple-600">{stats?.total_patients || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Patients</h3>
            <p className="text-sm text-muted-foreground">Total served</p>
          </Card>

          <Card className="p-6 border-2 border-yellow-200">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="h-8 w-8 text-yellow-600" />
              <span className="text-3xl font-bold text-yellow-600">${stats?.monthly_earnings || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">This Month</h3>
            <p className="text-sm text-muted-foreground">Earnings</p>
          </Card>
        </div>

        {/* Profile Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 md:col-span-2">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">Professional Profile</h3>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  toast({
                    title: "Edit Profile",
                    description: "Profile editing feature coming soon.",
                  });
                }}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Stethoscope className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="font-medium">Specialization:</span>
                <span className="ml-2">{user.specialization}</span>
              </div>
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="font-medium">Phone:</span>
                <span className="ml-2">{user.phone}</span>
              </div>
              <div className="flex items-center text-sm">
                <Mail className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="font-medium">Email:</span>
                <span className="ml-2">{user.email}</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="font-medium">Consultation Fee:</span>
                <span className="ml-2">${user.consultation_fee}</span>
              </div>
            </div>
            {user.bio && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{user.bio}</p>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  // Navigate to appointments page or show modal
                  toast({
                    title: "Appointments",
                    description: "All appointments are displayed below.",
                  });
                }}
              >
                <Calendar className="h-4 w-4 mr-2" />
                View All Appointments
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  toast({
                    title: "Patient Records",
                    description: "Patient records feature coming soon.",
                  });
                }}
              >
                <Users className="h-4 w-4 mr-2" />
                Patient Records
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  toast({
                    title: "Settings",
                    description: "Settings panel coming soon.",
                  });
                }}
              >
                <Edit className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="h-4 w-4 mr-2" />
                Update Availability
              </Button>
            </div>
          </Card>
        </div>

        {/* Recent Appointments */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-foreground">Recent Appointments</h3>
            <Button 
              variant="outline"
              onClick={() => {
                toast({
                  title: "All Appointments",
                  description: "Showing all recent and upcoming appointments below.",
                });
              }}
            >
              <Calendar className="h-4 w-4 mr-2" />
              View All
            </Button>
          </div>
          <Card className="p-6">
            {stats?.recent_appointments && stats.recent_appointments.length > 0 ? (
              <div className="space-y-4">
                {stats.recent_appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{appointment.user.name}</h4>
                        <Badge variant={
                          appointment.status === 'scheduled' ? 'default' :
                          appointment.status === 'completed' ? 'secondary' :
                          'destructive'
                        }>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {formatDate(appointment.appointment_date)} at {appointment.appointment_time}
                      </p>
                      <div className="flex items-center gap-2 mb-1">
                        {getCommunicationIcon(appointment.communication_mode)}
                        <span className="text-sm text-muted-foreground">
                          {getCommunicationLabel(appointment.communication_mode)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        <strong>Reason:</strong> {appointment.reason}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <strong>Contact:</strong> {appointment.user.email}
                        {appointment.user.phone && ` • ${appointment.user.phone}`}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {appointment.status === 'scheduled' && (
                        <>
                          <Button 
                            size="sm" 
                            onClick={() => openChat(
                              appointment.id,
                              appointment.user.name,
                              appointment.communication_mode
                            )}
                            className="gap-1"
                          >
                            <MessageSquare className="h-4 w-4" />
                            Chat
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => {
                              toast({
                                title: "Starting Consultation",
                                description: `Initiating ${getCommunicationLabel(appointment.communication_mode)} with ${appointment.user.name}`,
                              });
                            }}
                          >
                            {getCommunicationIcon(appointment.communication_mode)}
                            <span className="ml-2">Start</span>
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                          >
                            Complete
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No recent appointments to display.
                </p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
    
    {/* Chat Window */}
    {selectedChat && (
      <ChatWindow
        appointmentId={selectedChat.appointmentId}
        patientName={selectedChat.patientName}
        communicationMode={selectedChat.communicationMode}
        isOpen={true}
        onClose={closeChat}
        onStartMeeting={handleStartMeeting}
      />
    )}
    </>
  );
};

export default DoctorDashboard;
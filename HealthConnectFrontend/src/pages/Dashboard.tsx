import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { dashboardAPI, appointmentsAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Calendar, FileText, User as UserIcon, LogOut, Clock, CheckCircle2 } from "lucide-react";
import NotificationPanel from "@/components/NotificationPanel";

interface DashboardStats {
  upcoming_appointments: number;
  total_appointments: number;
  recent_appointments: Array<{
    id: number;
    doctor_name: string;
    appointment_date: string;
    appointment_time: string;
    status: string;
    reason?: string;
  }>;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, loading: authLoading, logout } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    } else if (user) {
      fetchDashboardData();
    }
  }, [user, authLoading, navigate]);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, appointmentsResponse] = await Promise.all([
        dashboardAPI.getStats(),
        appointmentsAPI.getAll()
      ]);
      setStats(statsResponse.data);
      setAppointments(appointmentsResponse.data);
    } catch (error: any) {
      console.error("Error fetching dashboard data:", error);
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
      navigate("/auth");
    } catch (error) {
      console.error("Error signing out:", error);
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

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            HealthConnect
          </h1>
          <div className="flex items-center gap-4">
            <NotificationPanel isOpen={false} onClose={() => {}} />
            <span className="text-sm text-muted-foreground">
              {user.name}
            </span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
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
            Manage your health appointments and medical records
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <Clock className="h-8 w-8 text-primary" />
              <span className="text-3xl font-bold text-primary">{stats?.upcoming_appointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Upcoming</h3>
            <p className="text-sm text-muted-foreground">Scheduled appointments</p>
          </Card>

          <Card className="p-6 border-2 border-accent/20">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="h-8 w-8 text-accent" />
              <span className="text-3xl font-bold text-accent">{stats?.total_appointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Total</h3>
            <p className="text-sm text-muted-foreground">All appointments</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer" onClick={() => navigate("/doctors")}>
            <Calendar className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Book Appointment
            </h3>
            <p className="text-sm text-muted-foreground">
              Find doctors and schedule consultations
            </p>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer">
            <FileText className="h-8 w-8 text-accent mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Medical Records
            </h3>
            <p className="text-sm text-muted-foreground">
              View your medical history and prescriptions
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer">
            <UserIcon className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Profile Settings</h3>
            <p className="text-sm text-muted-foreground">
              Update your personal information and preferences
            </p>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-foreground">Upcoming Appointments</h3>
            <Button onClick={() => navigate("/doctors")}>
              <Calendar className="h-4 w-4 mr-2" />
              Book New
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
                      <h4 className="font-semibold text-foreground">Dr. {appointment.doctor_name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.appointment_date)} at {appointment.appointment_time}
                      </p>
                      {appointment.reason && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Reason: {appointment.reason}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'scheduled' 
                          ? 'bg-blue-100 text-blue-800' 
                          : appointment.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No upcoming appointments. Book a consultation to get started!
                </p>
                <Button onClick={() => navigate("/doctors")}>
                  Browse Doctors
                </Button>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

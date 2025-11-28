import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminDashboardAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Loader2, 
  Users, 
  UserCheck, 
  UserCog, 
  Clock, 
  LogOut, 
  Shield,
  Check,
  X,
  Phone,
  Mail,
  DollarSign
} from "lucide-react";

interface AdminStats {
  total_users: number;
  total_patients: number;
  total_doctors: number;
  pending_doctors: number;
}

interface PendingDoctor {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  bio: string;
  license_number: string;
  consultation_fee: number;
  created_at: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [pendingDoctors, setPendingDoctors] = useState<PendingDoctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate("/admin/auth");
    } else {
      fetchDashboardData();
    }
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, doctorsResponse] = await Promise.all([
        adminDashboardAPI.getStats(),
        adminDashboardAPI.getPendingDoctors(),
      ]);
      
      setStats(statsResponse.data);
      setPendingDoctors(doctorsResponse.data);
    } catch (error: any) {
      console.error("Error fetching admin dashboard data:", error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
    navigate("/admin/auth");
  };

  const approveDoctor = async (doctorId: number) => {
    setActionLoading(doctorId);
    try {
      await adminDashboardAPI.approveDoctor(doctorId);
      toast({
        title: "Doctor Approved",
        description: "Doctor has been approved and can now login to the system.",
      });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error("Error approving doctor:", error);
      toast({
        title: "Error",
        description: "Failed to approve doctor.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const rejectDoctor = async (doctorId: number) => {
    if (!confirm("Are you sure you want to reject this doctor application? This action cannot be undone.")) {
      return;
    }
    
    setActionLoading(doctorId);
    try {
      await adminDashboardAPI.rejectDoctor(doctorId);
      toast({
        title: "Doctor Rejected",
        description: "Doctor application has been rejected and removed.",
      });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error("Error rejecting doctor:", error);
      toast({
        title: "Error",
        description: "Failed to reject doctor.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-red-600 mr-3" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Administrator</span>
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
            System Overview
          </h2>
          <p className="text-muted-foreground">
            Manage doctor registrations and monitor platform activity
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-8 w-8 text-blue-600" />
              <span className="text-3xl font-bold text-blue-600">{stats?.total_users || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Total Users</h3>
            <p className="text-sm text-muted-foreground">All registered users</p>
          </Card>

          <Card className="p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <UserCheck className="h-8 w-8 text-green-600" />
              <span className="text-3xl font-bold text-green-600">{stats?.total_patients || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Patients</h3>
            <p className="text-sm text-muted-foreground">Active patients</p>
          </Card>

          <Card className="p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <UserCog className="h-8 w-8 text-purple-600" />
              <span className="text-3xl font-bold text-purple-600">{stats?.total_doctors || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Verified Doctors</h3>
            <p className="text-sm text-muted-foreground">Approved doctors</p>
          </Card>

          <Card className="p-6 border-2 border-orange-200">
            <div className="flex items-center justify-between mb-2">
              <Clock className="h-8 w-8 text-orange-600" />
              <span className="text-3xl font-bold text-orange-600">{stats?.pending_doctors || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Pending</h3>
            <p className="text-sm text-muted-foreground">Awaiting approval</p>
          </Card>
        </div>

        {/* Pending Doctor Applications */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-foreground">Pending Doctor Applications</h3>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {pendingDoctors.length} pending
            </Badge>
          </div>
          
          {pendingDoctors.length > 0 ? (
            <div className="space-y-6">
              {pendingDoctors.map((doctor) => (
                <Card key={doctor.id} className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xl font-semibold text-foreground mb-2">{doctor.name}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{doctor.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{doctor.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <UserCog className="h-4 w-4 text-muted-foreground" />
                            <span><strong>Specialization:</strong> {doctor.specialization}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span><strong>Consultation Fee:</strong> ${doctor.consultation_fee}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">License Number:</p>
                        <p className="text-sm text-muted-foreground">{doctor.license_number}</p>
                      </div>
                      
                      {doctor.bio && (
                        <div>
                          <p className="text-sm font-medium text-foreground mb-1">Professional Bio:</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{doctor.bio}</p>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Applied on: {formatDate(doctor.created_at)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col justify-center gap-4">
                      <Button 
                        size="lg" 
                        className="w-full"
                        onClick={() => approveDoctor(doctor.id)}
                        disabled={actionLoading === doctor.id}
                      >
                        {actionLoading === doctor.id ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4 mr-2" />
                        )}
                        Approve Doctor
                      </Button>
                      
                      <Button 
                        size="lg" 
                        variant="destructive" 
                        className="w-full"
                        onClick={() => rejectDoctor(doctor.id)}
                        disabled={actionLoading === doctor.id}
                      >
                        {actionLoading === doctor.id ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <X className="h-4 w-4 mr-2" />
                        )}
                        Reject Application
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8">
              <div className="text-center">
                <UserCheck className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-2">
                  No pending doctor applications
                </p>
                <p className="text-sm text-muted-foreground">
                  All doctor applications have been processed.
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
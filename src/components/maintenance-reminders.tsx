import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, AlertTriangle, CheckCircle2, Clock, Settings, Mail } from 'lucide-react';
import { useState } from 'react';

export default function MaintenanceReminders() {
  const [notifications, setNotifications] = useState(true);

  const upcomingMaintenance = [
    {
      id: 1,
      equipment: "Hydraulic Press #1",
      customer: "John Smith",
      due_date: "2024-04-15",
      days_until: 15,
      type: "Preventive Maintenance",
      status: "upcoming"
    },
    {
      id: 2,
      equipment: "CNC Machine #3",
      customer: "Sarah Johnson",
      due_date: "2024-02-20",
      days_until: -5,
      type: "Repair Follow-up",
      status: "overdue"
    },
    {
      id: 3,
      equipment: "Air Compressor #1",
      customer: "Mike Davis",
      due_date: "2024-03-10",
      days_until: 7,
      type: "Inspection",
      status: "due_soon"
    },
    {
      id: 4,
      equipment: "Conveyor Belt #2",
      customer: "TechCorp Industries",
      due_date: "2024-05-01",
      days_until: 32,
      type: "Preventive Maintenance",
      status: "scheduled"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'due_soon': return 'bg-yellow-100 text-yellow-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      case 'due_soon': return <Clock className="w-4 h-4" />;
      case 'upcoming': return <Calendar className="w-4 h-4" />;
      case 'scheduled': return <CheckCircle2 className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'overdue': return 'Overdue';
      case 'due_soon': return 'Due Soon';
      case 'upcoming': return 'Upcoming';
      case 'scheduled': return 'Scheduled';
      default: return 'Unknown';
    }
  };

  const getDaysText = (days: number) => {
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    if (days === 1) return '1 day remaining';
    return `${days} days remaining`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Maintenance Reminders</h1>
            <p className="text-gray-600 mt-2">Stay on top of equipment maintenance schedules</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
            <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Mail className="w-4 h-4" />
              Send Reminders
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {upcomingMaintenance.filter(item => item.status === 'overdue').length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Requires immediate attention</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Due Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {upcomingMaintenance.filter(item => item.status === 'due_soon').length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Within 7 days</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {upcomingMaintenance.filter(item => item.status === 'upcoming').length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Next 30 days</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Scheduled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {upcomingMaintenance.filter(item => item.status === 'scheduled').length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Future maintenance</p>
            </CardContent>
          </Card>
        </div>

        {/* Notification Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>Configure how you receive maintenance reminders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Email Notifications</h4>
                <p className="text-sm text-gray-600">Receive email reminders for upcoming maintenance</p>
              </div>
              <Button 
                variant={notifications ? "default" : "outline"}
                onClick={() => setNotifications(!notifications)}
                className={notifications ? "bg-emerald-600 hover:bg-emerald-700" : ""}
              >
                {notifications ? "Enabled" : "Disabled"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Schedule</CardTitle>
            <CardDescription>All upcoming and overdue maintenance tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingMaintenance
                .sort((a, b) => a.days_until - b.days_until)
                .map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      item.status === 'overdue' ? 'bg-red-100' :
                      item.status === 'due_soon' ? 'bg-yellow-100' :
                      item.status === 'upcoming' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {getStatusIcon(item.status)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.equipment}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>Customer: {item.customer}</span>
                        <span>Type: {item.type}</span>
                        <span>Due: {item.due_date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <Badge className={`${getStatusColor(item.status)} flex items-center gap-1 mb-1`}>
                        {getStatusIcon(item.status)}
                        {getStatusText(item.status)}
                      </Badge>
                      <div className={`text-sm ${item.days_until < 0 ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                        {getDaysText(item.days_until)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Reschedule
                      </Button>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        Complete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
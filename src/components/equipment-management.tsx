import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Wrench, Search, Edit, Trash2, User, Calendar, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function EquipmentManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const customers = [
    { id: 1, name: "John Smith", company_name: "Smith Manufacturing" },
    { id: 2, name: "Sarah Johnson", company_name: "TechCorp Industries" },
    { id: 3, name: "Mike Davis", company_name: null }
  ];

  const equipment = [
    {
      id: 1,
      name: "Hydraulic Press #1",
      model: "HP-2000X",
      serial_number: "HP2000X-2023-001",
      location: "Factory Floor A",
      customer: { id: 1, name: "John Smith", company_name: "Smith Manufacturing" },
      status: "operational",
      last_maintenance: "2024-01-15",
      next_maintenance: "2024-04-15",
      maintenance_interval: 90
    },
    {
      id: 2,
      name: "CNC Machine #3",
      model: "CNC-5000",
      serial_number: "CNC5000-2023-003",
      location: "Workshop B",
      customer: { id: 2, name: "Sarah Johnson", company_name: "TechCorp Industries" },
      status: "maintenance",
      last_maintenance: "2024-01-20",
      next_maintenance: "2024-02-20",
      maintenance_interval: 30
    },
    {
      id: 3,
      name: "Air Compressor #1",
      model: "AC-1500",
      serial_number: "AC1500-2023-001",
      location: "Utility Room",
      customer: { id: 3, name: "Mike Davis", company_name: null },
      status: "overdue",
      last_maintenance: "2023-12-10",
      next_maintenance: "2024-01-10",
      maintenance_interval: 60
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle2 className="w-4 h-4" />;
      case 'maintenance': return <Wrench className="w-4 h-4" />;
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      default: return <Wrench className="w-4 h-4" />;
    }
  };

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.serial_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.customer.company_name && item.customer.company_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Equipment Management</h1>
            <p className="text-gray-600 mt-2">Manage equipment details and maintenance schedules</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
                <Plus className="w-4 h-4" />
                Add Equipment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Equipment</DialogTitle>
                <DialogDescription>
                  Add equipment details and assign to a customer.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="equipment-name">Equipment Name *</Label>
                  <Input id="equipment-name" placeholder="e.g., Hydraulic Press #1" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input id="model" placeholder="e.g., HP-2000X" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serial">Serial Number</Label>
                  <Input id="serial" placeholder="e.g., HP2000X-2023-001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Factory Floor A" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer">Customer *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      {customers.map((customer) => (
                        <SelectItem key={customer.id} value={customer.id.toString()}>
                          {customer.name} {customer.company_name && `(${customer.company_name})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interval">Maintenance Interval (Days)</Label>
                  <Input id="interval" type="number" placeholder="90" defaultValue="90" />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Add Equipment
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="Search by equipment name, model, serial number, or customer..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEquipment.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Wrench className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <div className="text-sm text-gray-600 mt-1">
                        {item.model} • {item.serial_number}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${getStatusColor(item.status)} flex items-center gap-1`}>
                      {getStatusIcon(item.status)}
                      {item.status}
                    </Badge>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    {item.customer.name}
                    {item.customer.company_name && ` (${item.customer.company_name})`}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                    <div className="text-sm">
                      <span className="text-gray-500">Last Maintenance:</span>
                      <div className="font-medium">{item.last_maintenance}</div>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Next Due:</span>
                      <div className={`font-medium ${item.status === 'overdue' ? 'text-red-600' : ''}`}>
                        {item.next_maintenance}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    Maintenance every {item.maintenance_interval} days
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">
                      View History
                    </Button>
                    <Button size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      Log Service
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEquipment.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Wrench className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No equipment found</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery ? "Try adjusting your search terms" : "Get started by adding your first equipment"}
              </p>
              {!searchQuery && (
                <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Equipment
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
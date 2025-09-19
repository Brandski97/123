import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon, Search, Filter, Download, FileText, Calendar as CalendarIcon2, Wrench, User, Clock, Plus } from 'lucide-react';
import { useState } from 'react';

export default function ServiceEventManagement() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [selectedServiceType, setSelectedServiceType] = useState("");

  const serviceEvents = [
    {
      id: 1,
      equipment: { name: "Hydraulic Press #1", customer: "John Smith" },
      service_type: "Preventive Maintenance",
      technician: "John Smith",
      service_date: "2024-01-15",
      service_time: "09:00",
      notes: "Replaced hydraulic fluid, checked seals and pressure valves. All systems operating within normal parameters.",
      parts_used: "Hydraulic fluid (5L), O-ring seals (x4)",
      labor_cost: 150.00,
      parts_cost: 85.50,
      status: "completed"
    },
    {
      id: 2,
      equipment: { name: "CNC Machine #3", customer: "Sarah Johnson" },
      service_type: "Repair",
      technician: "Sarah Johnson",
      service_date: "2024-01-20",
      service_time: "14:30",
      notes: "Fixed spindle bearing issue. Replaced worn bearing and recalibrated machine.",
      parts_used: "Spindle bearing, calibration tools",
      labor_cost: 200.00,
      parts_cost: 125.00,
      status: "completed"
    },
    {
      id: 3,
      equipment: { name: "Air Compressor #1", customer: "Mike Davis" },
      service_type: "Inspection",
      technician: "Mike Davis",
      service_date: "2024-01-10",
      service_time: "11:15",
      notes: "Annual safety inspection. All safety systems functioning properly. Minor oil leak detected and repaired.",
      parts_used: "Gasket seal",
      labor_cost: 75.00,
      parts_cost: 12.50,
      status: "completed"
    }
  ];

  const equipment = [
    { id: 1, name: "Hydraulic Press #1", customer: "John Smith" },
    { id: 2, name: "CNC Machine #3", customer: "Sarah Johnson" },
    { id: 3, name: "Air Compressor #1", customer: "Mike Davis" }
  ];

  const filteredEvents = serviceEvents.filter(event => {
    const matchesSearch = event.equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.equipment.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.technician.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesEquipment = !selectedEquipment || selectedEquipment === "all-equipment" || event.equipment.name === selectedEquipment;
    const matchesServiceType = !selectedServiceType || selectedServiceType === "all-types" || event.service_type === selectedServiceType;
    
    return matchesSearch && matchesEquipment && matchesServiceType;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Service Event Management</h1>
            <p className="text-gray-600 mt-2">Log and track all equipment service activities</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Data
            </Button>
            <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4" />
              Log Service Event
            </Button>
          </div>
        </div>

        <Tabs defaultValue="events" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="events" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Service Events
            </TabsTrigger>
            <TabsTrigger value="log-new" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Log New Service
            </TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Search & Filter
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label>Search</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input 
                        placeholder="Search events..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Equipment</Label>
                    <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                      <SelectTrigger>
                        <SelectValue placeholder="All equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-equipment">All equipment</SelectItem>
                        {equipment.map((item) => (
                          <SelectItem key={item.id} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={selectedServiceType} onValueChange={setSelectedServiceType}>
                      <SelectTrigger>
                        <SelectValue placeholder="All types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-types">All types</SelectItem>
                        <SelectItem value="Preventive Maintenance">Preventive Maintenance</SelectItem>
                        <SelectItem value="Repair">Repair</SelectItem>
                        <SelectItem value="Inspection">Inspection</SelectItem>
                        <SelectItem value="Calibration">Calibration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Date Range</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          Select dates
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Service Events List */}
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{event.equipment.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-1">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {event.equipment.customer}
                          </span>
                          <span className="flex items-center gap-1">
                            <CalendarIcon2 className="w-3 h-3" />
                            {event.service_date} at {event.service_time}
                          </span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-emerald-100 text-emerald-800">
                          {event.service_type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800">
                          {event.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Service Notes</h4>
                        <p className="text-sm text-gray-700">{event.notes}</p>
                      </div>
                      
                      {event.parts_used && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Parts Used</h4>
                          <p className="text-sm text-gray-700">{event.parts_used}</p>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                        <div className="text-sm">
                          <span className="text-gray-500">Technician:</span>
                          <div className="font-medium">{event.technician}</div>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">Labor Cost:</span>
                          <div className="font-medium">${event.labor_cost.toFixed(2)}</div>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">Parts Cost:</span>
                          <div className="font-medium">${event.parts_cost.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No service events found</h3>
                  <p className="text-gray-600 mb-4">
                    {searchQuery || selectedEquipment || selectedServiceType 
                      ? "Try adjusting your search or filter criteria" 
                      : "Get started by logging your first service event"}
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="log-new" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Log New Service Event</CardTitle>
                <CardDescription>Record a new service activity for equipment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="equipment">Equipment *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        {equipment.map((item) => (
                          <SelectItem key={item.id} value={item.id.toString()}>
                            {item.name} ({item.customer})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service-type">Service Type *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preventive">Preventive Maintenance</SelectItem>
                        <SelectItem value="repair">Repair</SelectItem>
                        <SelectItem value="inspection">Inspection</SelectItem>
                        <SelectItem value="calibration">Calibration</SelectItem>
                        <SelectItem value="emergency">Emergency Repair</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Service Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? date.toLocaleDateString() : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input type="time" defaultValue="09:00" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="technician">Technician</Label>
                  <Input placeholder="Technician name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Service Notes *</Label>
                  <Textarea 
                    placeholder="Describe the work performed, observations, and any issues found..."
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parts">Parts Used</Label>
                  <Textarea 
                    placeholder="List any parts or materials used during service"
                    className="min-h-[60px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="labor-cost">Labor Cost ($)</Label>
                    <Input type="number" placeholder="0.00" step="0.01" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parts-cost">Parts Cost ($)</Label>
                    <Input type="number" placeholder="0.00" step="0.01" />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                    Save Service Event
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Download, FileText, Filter, Search, Printer } from 'lucide-react';
import { useState } from 'react';

export default function DataExport() {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [selectedServiceType, setSelectedServiceType] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");

  const equipment = [
    { id: 1, name: "Hydraulic Press #1" },
    { id: 2, name: "CNC Machine #3" },
    { id: 3, name: "Air Compressor #1" },
    { id: 4, name: "Conveyor Belt #2" }
  ];

  const customers = [
    { id: 1, name: "John Smith" },
    { id: 2, name: "Sarah Johnson" },
    { id: 3, name: "Mike Davis" },
    { id: 4, name: "TechCorp Industries" }
  ];

  const serviceTypes = [
    "Preventive Maintenance",
    "Repair",
    "Inspection",
    "Calibration",
    "Emergency Repair"
  ];

  const exportFormats = [
    {
      id: 'pdf',
      name: 'PDF Report',
      description: 'Nicely formatted report with charts and summaries',
      icon: <FileText className="w-5 h-5" />,
      color: 'bg-red-100 text-red-800'
    },
    {
      id: 'csv',
      name: 'CSV Export',
      description: 'Raw data for use in spreadsheets and analysis',
      icon: <Download className="w-5 h-5" />,
      color: 'bg-green-100 text-green-800'
    }
  ];

  const previewData = [
    {
      date: "2024-01-15",
      equipment: "Hydraulic Press #1",
      customer: "John Smith",
      service_type: "Preventive Maintenance",
      technician: "John Smith",
      labor_cost: 150.00,
      parts_cost: 85.50,
      total_cost: 235.50
    },
    {
      date: "2024-01-20",
      equipment: "CNC Machine #3",
      customer: "Sarah Johnson",
      service_type: "Repair",
      technician: "Sarah Johnson",
      labor_cost: 200.00,
      parts_cost: 125.00,
      total_cost: 325.00
    },
    {
      date: "2024-01-10",
      equipment: "Air Compressor #1",
      customer: "Mike Davis",
      service_type: "Inspection",
      technician: "Mike Davis",
      labor_cost: 75.00,
      parts_cost: 12.50,
      total_cost: 87.50
    }
  ];

  const totalRecords = previewData.length;
  const totalLaborCost = previewData.reduce((sum, item) => sum + item.labor_cost, 0);
  const totalPartsCost = previewData.reduce((sum, item) => sum + item.parts_cost, 0);
  const totalCost = totalLaborCost + totalPartsCost;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Data Export</h1>
          <p className="text-gray-600 mt-2">Export equipment service history and maintenance data</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Export Filters
                </CardTitle>
                <CardDescription>Configure what data to include in your export</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Date Range */}
                <div className="space-y-3">
                  <Label>Date Range</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500">Start Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal text-xs">
                            <CalendarIcon className="mr-2 h-3 w-3" />
                            {startDate ? startDate.toLocaleDateString() : "Start"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={setStartDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500">End Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal text-xs">
                            <CalendarIcon className="mr-2 h-3 w-3" />
                            {endDate ? endDate.toLocaleDateString() : "End"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={setEndDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>

                {/* Equipment Filter */}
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

                {/* Customer Filter */}
                <div className="space-y-2">
                  <Label>Customer</Label>
                  <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                    <SelectTrigger>
                      <SelectValue placeholder="All customers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-customers">All customers</SelectItem>
                      {customers.map((customer) => (
                        <SelectItem key={customer.id} value={customer.name}>
                          {customer.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Service Type Filter */}
                <div className="space-y-2">
                  <Label>Service Type</Label>
                  <Select value={selectedServiceType} onValueChange={setSelectedServiceType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All service types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-service-types">All service types</SelectItem>
                      {serviceTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Clear Filters */}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setStartDate(undefined);
                    setEndDate(undefined);
                    setSelectedEquipment("");
                    setSelectedCustomer("");
                    setSelectedServiceType("");
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>

            {/* Export Formats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Export Formats</CardTitle>
                <CardDescription>Choose your preferred export format</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {exportFormats.map((format) => (
                  <div key={format.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${format.color}`}>
                        {format.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{format.name}</h4>
                        <p className="text-xs text-gray-600">{format.description}</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      Export
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Data Preview</CardTitle>
                <CardDescription>Preview of data that will be exported based on your filters</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Summary Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{totalRecords}</div>
                    <div className="text-sm text-gray-600">Records</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">${totalLaborCost.toFixed(2)}</div>
                    <div className="text-sm text-gray-600">Labor Cost</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">${totalPartsCost.toFixed(2)}</div>
                    <div className="text-sm text-gray-600">Parts Cost</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">${totalCost.toFixed(2)}</div>
                    <div className="text-sm text-gray-600">Total Cost</div>
                  </div>
                </div>

                {/* Data Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-medium text-gray-900">Date</th>
                        <th className="text-left p-2 font-medium text-gray-900">Equipment</th>
                        <th className="text-left p-2 font-medium text-gray-900">Customer</th>
                        <th className="text-left p-2 font-medium text-gray-900">Service Type</th>
                        <th className="text-left p-2 font-medium text-gray-900">Technician</th>
                        <th className="text-right p-2 font-medium text-gray-900">Total Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previewData.map((row, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="p-2">{row.date}</td>
                          <td className="p-2">{row.equipment}</td>
                          <td className="p-2">{row.customer}</td>
                          <td className="p-2">
                            <Badge variant="secondary" className="text-xs">
                              {row.service_type}
                            </Badge>
                          </td>
                          <td className="p-2">{row.technician}</td>
                          <td className="p-2 text-right font-medium">${row.total_cost.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {previewData.length === 0 && (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No data to preview</h3>
                    <p className="text-gray-600">Adjust your filters to see data that will be exported</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
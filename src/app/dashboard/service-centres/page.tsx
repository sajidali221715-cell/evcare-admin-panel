"use client";

import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, MapPin, Phone, Users, Box, Pencil, Trash2, Image as ImageIcon, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const mockCentres = [
  {
    id: "SC-001",
    name: "Delhi Central Hub",
    manager: "Rakesh Verma",
    phone: "+91 98765 00001",
    email: "delhi.central@evcare.com",
    address: "123, Connaught Place, New Delhi, Delhi, 110001",
    workingHours: "09:00 AM - 07:00 PM",
    status: "Active",
    employees: 12,
    vendors: 4,
    imageUrl: "/service-centres/sc-1.png",
  },
  {
    id: "SC-002",
    name: "Mumbai West Coast",
    manager: "Vikram Singh",
    phone: "+91 98765 00002",
    email: "mumbai.west@evcare.com",
    address: "45, Andheri West, Mumbai, Maharashtra, 400053",
    workingHours: "08:00 AM - 08:00 PM",
    status: "Active",
    employees: 18,
    vendors: 6,
    imageUrl: "/service-centres/sc-2.png",
  },
  {
    id: "SC-003",
    name: "Pune East Branch",
    manager: "Anita Desai",
    phone: "+91 98765 00003",
    email: "pune.east@evcare.com",
    address: "78, Viman Nagar, Pune, Maharashtra, 411014",
    workingHours: "09:30 AM - 06:30 PM",
    status: "Maintenance",
    employees: 8,
    vendors: 2,
    imageUrl: "/service-centres/sc-3.png",
  },
];

export default function ServiceCentresPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Service Centres</h2>
          <p className="text-muted-foreground mt-1">
            Manage your service locations and assignments.
          </p>
        </div>
        
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger render={<Button className="bg-primary hover:bg-primary/90 text-primary-foreground" />}>
            <Plus className="mr-2 h-4 w-4" /> Add Centre
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Service Centre</DialogTitle>
              <DialogDescription>
                Fill in the details for the new service location.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4 grid-cols-1 md:grid-cols-2">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Centre Name</label>
                <Input placeholder="Delhi Central Hub" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Manager</label>
                <Input placeholder="Rakesh Verma" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Phone</label>
                <Input placeholder="+91 98765 00001" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="centre@evcare.com" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label className="text-sm font-medium">Address</label>
                <Input placeholder="123, Main Street" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">City</label>
                <Input placeholder="New Delhi" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">State</label>
                <Input placeholder="Delhi" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Pincode</label>
                <Input placeholder="110001" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Working Hours</label>
                <Input placeholder="09:00 AM - 07:00 PM" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Latitude</label>
                <Input placeholder="28.6139" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Longitude</label>
                <Input placeholder="77.2090" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label className="text-sm font-medium">Upload Centre Image</label>
                <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 cursor-pointer transition-colors">
                  <ImageIcon className="h-8 w-8 mb-2" />
                  <span>Click to upload or drag and drop</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90" onClick={() => setIsAddModalOpen(false)}>
                Save Service Centre
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg border border-border/50 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search service centres..."
            className="pl-9 bg-background/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="w-full sm:w-auto">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCentres.map((centre) => (
          <Card key={centre.id} className="overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="h-48 bg-muted relative">
              {centre.imageUrl ? (
                <img 
                  src={centre.imageUrl} 
                  alt={centre.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Building2 className="h-12 w-12 text-primary/40" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shadow-sm backdrop-blur-md ${
                  centre.status === "Active" 
                    ? "bg-green-100/90 text-green-800" 
                    : "bg-yellow-100/90 text-yellow-800"
                }`}>
                  {centre.status}
                </span>
              </div>
            </div>
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg leading-tight">{centre.name}</h3>
                  <p className="text-xs text-muted-foreground">{centre.id}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0 -mr-2" />}>
                      <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Pencil className="mr-2 h-4 w-4" /> Edit Centre
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Users className="mr-2 h-4 w-4" /> Assign Employees
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Box className="mr-2 h-4 w-4" /> Assign Inventory
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-3 text-sm flex-1">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                  <span className="text-muted-foreground leading-snug">{centre.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground">{centre.phone}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t flex justify-between text-sm">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs">Manager</span>
                  <span className="font-medium">{centre.manager}</span>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-muted-foreground text-xs">Staff</span>
                    <span className="font-medium">{centre.employees}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-muted-foreground text-xs">Vendors</span>
                    <span className="font-medium">{centre.vendors}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

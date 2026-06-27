"use client";

import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const mockVendors = [
  {
    id: "VEN-001",
    name: "Suresh Gupta",
    company: "EcoParts India Ltd",
    contact: "+91 98765 11111",
    email: "contact@ecoparts.in",
    gst: "27AADCE1234F1Z5",
    products: "Batteries, Motors",
    status: "Active",
  },
  {
    id: "VEN-002",
    name: "Ramesh Trading",
    company: "SpeedEV Components",
    contact: "+91 98765 22222",
    email: "sales@speedev.com",
    gst: "29BBBBB1234F1Z6",
    products: "Brake Pads, Tyres",
    status: "Active",
  },
  {
    id: "VEN-003",
    name: "AutoMotive Spares",
    company: "EV Spares Hub",
    contact: "+91 98765 33333",
    email: "info@evspareshub.in",
    gst: "24CCCCC1234F1Z7",
    products: "Controllers, Displays",
    status: "Inactive",
  },
];

export default function VendorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Vendor Management</h2>
          <p className="text-muted-foreground mt-1">
            Manage your suppliers and part vendors.
          </p>
        </div>
        
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger render={<Button className="bg-primary hover:bg-primary/90 text-primary-foreground" />}>
            <Plus className="mr-2 h-4 w-4" /> Add Vendor
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Vendor</DialogTitle>
              <DialogDescription>
                Provide vendor details below to onboard them.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label htmlFor="company" className="text-sm font-medium">Company Name</label>
                <Input id="company" placeholder="EcoParts Ltd" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="contact" className="text-sm font-medium">Contact Person</label>
                <Input id="contact" placeholder="Suresh" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="gst" className="text-sm font-medium">GST Number</label>
                <Input id="gst" placeholder="27AADCE..." />
              </div>
              <div className="grid gap-2">
                <label htmlFor="products" className="text-sm font-medium">Products Supplied</label>
                <Input id="products" placeholder="Batteries, Motors" />
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit" className="bg-primary hover:bg-primary/90" onClick={() => setIsAddModalOpen(false)}>
                Save Vendor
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
            placeholder="Search vendors..."
            className="pl-9 bg-background/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="w-full sm:w-auto">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-md border bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>Company</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Email & Phone</TableHead>
                <TableHead>GST No</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockVendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell className="font-medium">{vendor.company}</TableCell>
                  <TableCell>{vendor.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-col text-sm">
                      <span>{vendor.contact}</span>
                      <span className="text-muted-foreground">{vendor.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-mono text-muted-foreground">{vendor.gst}</TableCell>
                  <TableCell className="text-sm max-w-[200px] truncate">{vendor.products}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      vendor.status === "Active" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-gray-100 text-gray-800"
                    }`}>
                      {vendor.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0" />}>
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4 text-muted-foreground" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

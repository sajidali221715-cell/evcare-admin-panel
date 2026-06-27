"use client";

import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Download, Eye, Pencil, Trash2, Package } from "lucide-react";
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

const mockInventory = [
  {
    id: "INV-001",
    partName: "Lithium-ion Battery Pack 72V",
    partNumber: "BATT-72V-01",
    category: "Battery",
    vendor: "EcoParts India Ltd",
    price: "₹35,000",
    stock: 45,
    minStock: 20,
    unit: "pcs",
    status: "In Stock",
  },
  {
    id: "INV-002",
    partName: "Front Disc Brake Pad",
    partNumber: "BRK-PAD-F-05",
    category: "Brakes",
    vendor: "SpeedEV Components",
    price: "₹450",
    stock: 12,
    minStock: 50,
    unit: "pairs",
    status: "Low Stock",
  },
  {
    id: "INV-003",
    partName: "BLDC Hub Motor 2000W",
    partNumber: "MTR-2000-BLDC",
    category: "Motor",
    vendor: "EcoParts India Ltd",
    price: "₹12,500",
    stock: 0,
    minStock: 10,
    unit: "pcs",
    status: "Out of Stock",
  },
  {
    id: "INV-004",
    partName: "LED Headlight Assembly",
    partNumber: "LGT-HD-LED",
    category: "Lighting",
    vendor: "AutoMotive Spares",
    price: "₹1,200",
    stock: 150,
    minStock: 30,
    unit: "pcs",
    status: "In Stock",
  },
];

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
          <p className="text-muted-foreground mt-1">
            Track and manage EV spare parts across all locations.
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger render={<Button className="bg-primary hover:bg-primary/90 text-primary-foreground" />}>
              <Plus className="mr-2 h-4 w-4" /> Add Item
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Inventory Item</DialogTitle>
                <DialogDescription>
                  Enter the spare part details below.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4 grid-cols-1 md:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Part Name</label>
                  <Input placeholder="Lithium-ion Battery" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Part Number</label>
                  <Input placeholder="BATT-72V-01" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Category</label>
                  <Input placeholder="Battery" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Vendor</label>
                  <Input placeholder="Select Vendor" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Buying Price (₹)</label>
                  <Input type="number" placeholder="30000" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Selling Price (₹)</label>
                  <Input type="number" placeholder="35000" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Current Stock</label>
                  <Input type="number" placeholder="0" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Minimum Stock Alert</label>
                  <Input type="number" placeholder="10" />
                </div>
                <div className="grid gap-2 md:col-span-2">
                  <label className="text-sm font-medium">Item Image</label>
                  <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 cursor-pointer transition-colors">
                    <span>Click to upload image</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-primary hover:bg-primary/90" onClick={() => setIsAddModalOpen(false)}>
                  Save Item
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg border border-border/50 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search parts by name or number..."
            className="pl-9 bg-background/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Filter className="mr-2 h-4 w-4" /> Category
          </Button>
          <Button variant="outline" className="w-full sm:w-auto">
            <Filter className="mr-2 h-4 w-4" /> Status
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>Part Details</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-muted rounded flex items-center justify-center border text-muted-foreground">
                        <Package className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium">{item.partName}</span>
                        <span className="text-xs text-muted-foreground">{item.partNumber}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{item.category}</TableCell>
                  <TableCell className="text-sm max-w-[150px] truncate">{item.vendor}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{item.stock} {item.unit}</span>
                      <span className="text-xs text-muted-foreground">Min: {item.minStock}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.price}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === "In Stock" 
                        ? "bg-green-100 text-green-800" 
                        : item.status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}>
                      {item.status}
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
                          <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4 text-muted-foreground" />
                          Edit Item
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

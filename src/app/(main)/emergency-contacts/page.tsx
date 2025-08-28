"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Phone, UserPlus, ShieldAlert, Ambulance, Building, Trash2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Contact = {
  id: number;
  name: string;
  phone: string;
  type: "Official" | "Personal";
};

const initialContacts: Contact[] = [
  { id: 1, name: "Police Department", phone: "911", type: "Official" },
  { id: 2, name: "Fire Department", phone: "911", type: "Official" },
  { id: 3, name: "Ambulance Services", phone: "911", type: "Official" },
];

export default function EmergencyContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const { toast } = useToast();

  const handleSaveContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;

    if (editingContact) {
      setContacts(
        contacts.map((c) => (c.id === editingContact.id ? { ...c, name, phone } : c))
      );
      toast({ title: "Contact Updated", description: `${name} has been updated.` });
    } else {
      const newContact: Contact = {
        id: Date.now(),
        name,
        phone,
        type: "Personal",
      };
      setContacts([...contacts, newContact]);
      toast({ title: "Contact Added", description: `${name} has been added to your contacts.` });
    }
    
    setEditingContact(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setIsDialogOpen(true);
  };

  const handleDelete = (contactId: number) => {
    setContacts(contacts.filter((c) => c.id !== contactId));
    toast({ title: "Contact Deleted", variant: 'destructive'});
  };

  const getIcon = (type: Contact["type"], name: string) => {
    if (type === "Official") {
      if (name.includes("Police")) return <ShieldAlert className="w-6 h-6 text-blue-500" />;
      if (name.includes("Ambulance")) return <Ambulance className="w-6 h-6 text-red-500" />;
      if (name.includes("Fire")) return <Building className="w-6 h-6 text-orange-500" />;
    }
    return <Phone className="w-6 h-6 text-primary" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Emergency Contacts</h1>
          <p className="text-muted-foreground">
            Quick access to official and personal emergency numbers.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingContact(null)}>
              <UserPlus className="mr-2 h-4 w-4" /> Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingContact ? "Edit Contact" : "Add New Contact"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveContact}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input id="name" name="name" defaultValue={editingContact?.name} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">Phone</Label>
                  <Input id="phone" name="phone" defaultValue={editingContact?.phone} className="col-span-3" required />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
                <Button type="submit">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((contact) => (
          <Card key={contact.id} className="group transition-shadow hover:shadow-lg">
            <CardContent className="pt-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {getIcon(contact.type, contact.name)}
                </div>
                <div>
                  <p className="font-semibold">{contact.name}</p>
                  <p className="text-muted-foreground text-sm">{contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {contact.type === 'Personal' && (
                    <>
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(contact)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(contact.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                    </>
                )}
                <Button variant="outline" size="icon" asChild>
                    <a href={`tel:${contact.phone}`}>
                        <Phone className="h-4 w-4 text-primary" />
                    </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

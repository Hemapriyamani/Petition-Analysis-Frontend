import OfficerSidebar from "@/components/officer/OfficerSidebar";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const petitionData = {
  id: "P-1023",
  title: "Street lights not working in 3rd cross street",
  department: "Electrical",
  priority: "High",
  status: "Pending",
  description:
    "Residents of 3rd cross street have reported that street lights have been non-functional for the last 4 days.",
  location: "3rd Cross Street, Near Park Area, Chennai",
  petitioner: {
    name: "Ravi Kumar",
    mobile: "9876543210",
    email: "ravi.kumar@example.com",
  },
  attachments: [
    {
      name: "street_light_issue.jpg",
      url: "https://via.placeholder.com/150",
    },
  ],
  receivedOn: "24 Nov 2025",
};

export default function OfficerPetitionDetails() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Top Navbar */}
      <OfficerSidebar />

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-4 pb-10">
        {/* (👆 pt-4 fixes the space issue — change to pt-2 for even tighter alignment) */}

        <h1 className="text-3xl font-bold text-foreground mb-6">
          Petition Details
        </h1>

        <Card className="p-6 space-y-6 shadow-sm">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-muted-foreground">
                {petitionData.id}
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                {petitionData.title}
              </h2>
            </div>

            <div className="flex gap-2 self-start">
              <span className="px-3 py-1 rounded-full text-xs bg-red-100 text-red-700 font-semibold">
                {petitionData.priority}
              </span>

              <span className="px-3 py-1 rounded-full text-xs bg-amber-100 text-amber-700 font-semibold">
                {petitionData.status}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-foreground mb-1">Description</h3>
            <p className="text-muted-foreground">{petitionData.description}</p>
          </div>

          {/* Petitioner Details */}
          <div>
            <h3 className="font-semibold text-foreground mb-1">
              Petitioner Details
            </h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p><strong className="text-foreground">Name:</strong> {petitionData.petitioner.name}</p>
              <p><strong className="text-foreground">Mobile:</strong> {petitionData.petitioner.mobile}</p>
              <p><strong className="text-foreground">Email:</strong> {petitionData.petitioner.email}</p>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-semibold text-foreground mb-1">Location</h3>
            <p className="text-muted-foreground">{petitionData.location}</p>
          </div>

          {/* Attachments */}
          <div>
            <h3 className="font-semibold text-foreground mb-1">Attachments</h3>
            <div className="flex gap-4 flex-wrap mt-2">
              {petitionData.attachments.map((a, i) => (
                <img
                  key={i}
                  src={a.url}
                  alt={a.name}
                  className="w-28 h-28 object-cover rounded-lg border bg-white"
                />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-2">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Mark as Resolved
            </Button>

            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Mark In‑Progress
            </Button>
          </div>

        </Card>
      </main>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import OfficerSidebar from "@/components/officer/OfficerSidebar"; // Top Navbar

const petitions = [
  {
    id: "P-1023",
    title: "Street lights not working in 3rd cross street",
    department: "Electrical",
    priority: "High",
    status: "Pending",
    receivedOn: "24 Nov 2025",
  },
  {
    id: "P-1017",
    title: "Garbage not collected for 5 days",
    department: "Sanitation",
    priority: "Medium",
    status: "In Progress",
    receivedOn: "22 Nov 2025",
  },
  {
    id: "P-1003",
    title: "Broken manhole near school",
    department: "Public Works",
    priority: "Medium",
    status: "Pending",
    receivedOn: "21 Nov 2025",
  },
];

const statusBadge = (status: string) =>
  status === "Resolved"
    ? "bg-emerald-100 text-emerald-700"
    : status === "In Progress"
    ? "bg-blue-100 text-blue-700"
    : "bg-amber-100 text-amber-700";

const priorityBadge = (priority: string) =>
  priority === "High"
    ? "bg-red-100 text-red-700"
    : priority === "Medium"
    ? "bg-orange-100 text-orange-700"
    : "bg-gray-200 text-gray-700";

export default function OfficerPetitions() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-hero">

      {/* TOP NAVBAR */}
      <OfficerSidebar />

      {/* MAIN CONTENT */}
      <main className="container mx-auto px-4 pt-6 pb-10">
        <h1 className="text-3xl font-bold mb-6 text-foreground">Petitions</h1>

        {/* PETITION CARDS GRID */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {petitions.map((p) => (
            <Card
              key={p.id}
              className="p-4 cursor-pointer hover:shadow-md transition border"
              onClick={() => navigate(`/officer/petitions/${p.id}`)}
            >
              <p className="text-xs font-mono text-muted-foreground">{p.id}</p>

              <h2 className="text-lg font-semibold text-foreground mt-1">
                {p.title}
              </h2>

              <p className="text-sm text-muted-foreground">{p.department}</p>

              <div className="flex items-center justify-between mt-3">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${priorityBadge(
                    p.priority
                  )}`}
                >
                  {p.priority}
                </span>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge(
                    p.status
                  )}`}
                >
                  {p.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

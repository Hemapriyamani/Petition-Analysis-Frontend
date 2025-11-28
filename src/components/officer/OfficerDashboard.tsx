import OfficerSidebar from "@/components/officer/OfficerSidebar";
import { Card } from "@/components/ui/card";

type PetitionStatus = "Pending" | "In Progress" | "Resolved";

type OfficerPetition = {
  id: string;
  title: string;
  department: string;
  status: PetitionStatus;
  priority: "Low" | "Medium" | "High";
  receivedOn: string;
};

const petitions: OfficerPetition[] = [
  {
    id: "P-1023",
    title: "Street lights not working in 3rd cross street",
    department: "Electrical",
    status: "Pending",
    priority: "High",
    receivedOn: "24 Nov 2025",
  },
  {
    id: "P-1017",
    title: "Garbage not collected for 5 days",
    department: "Sanitation",
    status: "In Progress",
    priority: "Medium",
    receivedOn: "22 Nov 2025",
  },
  {
    id: "P-1003",
    title: "Broken manhole near school",
    department: "Public Works",
    status: "Pending",
    priority: "Medium",
    receivedOn: "21 Nov 2025",
  },
  {
    id: "P-0999",
    title: "Water leakage near bus stand",
    department: "Water Supply",
    status: "Resolved",
    priority: "High",
    receivedOn: "18 Nov 2025",
  },
  {
    id: "P-0990",
    title: "Foggy drainage near market",
    department: "Sanitation",
    status: "Resolved",
    priority: "Low",
    receivedOn: "16 Nov 2025",
  },
];

const OfficerDashboard = () => {
  const total = petitions.length;
  const resolved = petitions.filter((p) => p.status === "Resolved").length;
  const pending = petitions.filter((p) => p.status === "Pending").length;
  const inProgress = petitions.filter((p) => p.status === "In Progress").length;

  const resolvedPercent = total ? Math.round((resolved / total) * 100) : 0;
  const urgentPetitions = petitions.filter(
    (p) => p.priority === "High" && p.status !== "Resolved"
  );

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Sticky Navbar */}
      <OfficerSidebar />

      {/* MAIN CONTENT — removed top padding */}
      <main className="container mx-auto px-4 pb-10 pt-6 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Officer Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Analytics of petitions assigned to you.
          </p>
        </div>

        {/* TOP STATS (4 CARDS) */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-medium">Total Petitions</p>
            <p className="mt-2 text-3xl font-bold">{total}</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-medium">Resolved</p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">{resolved}</p>
            <p className="text-xs mt-1 text-muted-foreground">{resolvedPercent}% of total</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-medium">In Progress</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">{inProgress}</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-medium">Pending</p>
            <p className="mt-2 text-3xl font-bold text-amber-600">{pending}</p>
          </Card>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* LEFT SIDE: STATUS + URGENT */}
          <div className="space-y-6">

            {/* STATUS BREAKDOWN */}
            <Card className="p-6 space-y-3">
              <h2 className="text-lg font-semibold">Status Breakdown</h2>

              <div className="space-y-3">

                <div>
                  <div className="flex justify-between text-sm">
                    <span>Resolved</span>
                    <span className="font-medium">{resolved}</span>
                  </div>
                  <div className="h-2 mt-1 rounded-full bg-emerald-100">
                    <div
                      className="h-2 rounded-full bg-emerald-500"
                      style={{ width: `${resolvedPercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span>In Progress</span>
                  <span className="font-medium">{inProgress}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>Pending</span>
                  <span className="font-medium">{pending}</span>
                </div>

              </div>
            </Card>

            {/* URGENT PETITIONS */}
            <Card className="p-6 space-y-3">
              <h2 className="text-lg font-semibold text-red-600">🔥 Urgent Petitions</h2>

              <div className="space-y-3">
                {urgentPetitions.length > 0 ? (
                  urgentPetitions.map((p) => (
                    <div key={p.id} className="px-3 py-2 border rounded-lg bg-red-50">
                      <div className="flex justify-between text-xs">
                        <span className="font-mono text-muted-foreground">{p.id}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-200 text-amber-800">
                          {p.status}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.department} • {p.receivedOn}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm italic text-muted-foreground">No urgent petitions 🎉</p>
                )}
              </div>
            </Card>

          </div>

          {/* RIGHT SIDE: RECENT PETITIONS */}
          <Card className="p-6 space-y-3">
            <h2 className="text-lg font-semibold">Recent Petitions</h2>

            <div className="space-y-3">
              {petitions.map((p) => (
                <div key={p.id} className="px-3 py-2 border rounded-lg bg-card/60">

                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-muted-foreground">{p.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      p.status === "Resolved"
                        ? "bg-emerald-100 text-emerald-700"
                        : p.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-amber-100 text-amber-700"
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <p className="text-sm font-medium">{p.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.department} • {p.receivedOn}
                  </p>

                </div>
              ))}
            </div>
          </Card>
        </div>

      </main>
    </div>
  );
};

export default OfficerDashboard;

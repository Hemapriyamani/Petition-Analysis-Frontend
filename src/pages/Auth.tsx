import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText } from "lucide-react";

const Auth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState("petitioner");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (role === "petitioner") {
        navigate("/petitioner/dashboard");
      } else if (role === "officer") {
        navigate("/officer/dashboard");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">

      {/* Center container */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">

          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2 mb-4">
              <FileText className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">PetitionX</span>
            </Link>

            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">Sign in to continue</p>
          </div>

          {/* Auth Card */}
          <Card className="p-6">
            <Tabs defaultValue="signin" className="w-full">

              {/* Tab buttons */}
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              {/* ---------------- SIGN IN ---------------- */}
              <TabsContent value="signin">
                <form onSubmit={handleSubmit} className="space-y-4">

                  {/* ROLE SELECT */}
                  <div className="space-y-2">
                    <Label>Select Role</Label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full border rounded-md p-2"
                    >
                      <option value="petitioner">Petitioner</option>
                      <option value="officer">Officer</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Email or Mobile</Label>
                    <Input type="text" placeholder="Enter email or mobile number" required />
                  </div>

                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input type="password" placeholder="Enter password" required />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Please wait..." : "Sign In"}
                  </Button>

                </form>
              </TabsContent>

              {/* ---------------- SIGN UP ---------------- */}
              <TabsContent value="signup">
                <form onSubmit={handleSubmit} className="space-y-4">

                  {/* ROLE SELECT */}
                  <div className="space-y-2">
                    <Label>Select Role</Label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full border rounded-md p-2"
                    >
                      <option value="petitioner">Petitioner</option>
                      <option value="officer">Officer</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="Enter your full name" required />
                  </div>

                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" placeholder="Enter your email" required />
                  </div>

                  <div className="space-y-2">
                    <Label>Mobile</Label>
                    <Input type="tel" placeholder="Enter mobile number" required />
                  </div>

                  {/* Officer DEPARTMENT FIELD (ONLY for officer role) */}
                  {role === "officer" && (
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <select required className="w-full border rounded-md p-2">
                        <option value="">Select Department</option>
                        <option value="public-works">Public Works</option>
                        <option value="electricity">Electricity</option>
                        <option value="water">Water Supply</option>
                        <option value="health">Health Department</option>
                        <option value="revenue">Revenue</option>
                        <option value="education">Education</option>
                      </select>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input type="password" placeholder="Create a password" required />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating..." : "Create Account"}
                  </Button>

                </form>
              </TabsContent>

            </Tabs>
          </Card>

        </div>
      </div>
    </div>
  );
};

export default Auth;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Users, Briefcase } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", 
  "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", 
  "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", 
  "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", 
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", 
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", 
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", 
  "Wisconsin", "Wyoming"
];

const AddressForm = () => {
  const { toast } = useToast();
  const [moveType, setMoveType] = useState("permanent");
  const [whoMoving, setWhoMoving] = useState("");
  const [newConstruction, setNewConstruction] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Form Submitted",
      description: "Your address change request has been received.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-[hsl(var(--section-header))] text-white py-4 px-6 rounded-t-lg">
        <h1 className="text-xl font-semibold text-center">File Change of Address</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-b-lg">
        {/* Type of Move */}
        <div className="bg-[hsl(var(--section-bg))] p-6 border-b">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Type of Move?</h2>
          <RadioGroup value={moveType} onValueChange={setMoveType} className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-2">
              <RadioGroupItem value="permanent" id="permanent" />
              <div>
                <Label htmlFor="permanent" className="font-semibold cursor-pointer">Permanent</Label>
                <p className="text-sm text-muted-foreground">Select Permanent if you have no plans to move back to your old address.</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <RadioGroupItem value="temporary" id="temporary" />
              <div>
                <Label htmlFor="temporary" className="font-semibold cursor-pointer">Temporary</Label>
                <p className="text-sm text-muted-foreground">Select Temporary if you plan to return to your old address within 6 months.</p>
              </div>
            </div>
          </RadioGroup>

          <div className="mt-6">
            <Label htmlFor="startDate" className="font-semibold">Start Forward Date:</Label>
            <Input type="date" id="startDate" className="mt-2 max-w-xs" required />
          </div>
        </div>

        {/* Who is moving */}
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Who is moving?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setWhoMoving("individual")}
              className={`p-6 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                whoMoving === "individual"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <User className="w-12 h-12 text-primary" />
              <span className="font-medium">Individual</span>
            </button>
            <button
              type="button"
              onClick={() => setWhoMoving("family")}
              className={`p-6 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                whoMoving === "family"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <Users className="w-12 h-12 text-primary" />
              <span className="font-medium">Family</span>
            </button>
            <button
              type="button"
              onClick={() => setWhoMoving("business")}
              className={`p-6 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                whoMoving === "business"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <Briefcase className="w-12 h-12 text-primary" />
              <span className="font-medium">Business</span>
            </button>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-[hsl(var(--section-bg))] p-6 border-b">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Enter Your Contact Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" required />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" required />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input type="email" id="email" required />
            </div>
            <div>
              <Label htmlFor="confirmEmail">Re-enter your email address</Label>
              <Input type="email" id="confirmEmail" required />
            </div>
          </div>
          <div className="mt-4">
            <Label>Phone number</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <Input placeholder="XXX" maxLength={3} required />
              <Input placeholder="XXX" maxLength={3} required />
              <Input placeholder="XXXX" maxLength={4} required />
            </div>
          </div>
        </div>

        {/* Old Address */}
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Enter Your Old Address</h2>
          <div>
            <Label htmlFor="oldAddress">OLD Address: Include your apt. or suite number if appropriate</Label>
            <Input id="oldAddress" className="mt-2" required />
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div>
              <Label htmlFor="oldCity">OLD City</Label>
              <Input id="oldCity" required />
            </div>
            <div>
              <Label htmlFor="oldState">OLD State</Label>
              <Select required>
                <SelectTrigger id="oldState">
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  {US_STATES.map((state) => (
                    <SelectItem key={state} value={state.toLowerCase()}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="oldZip">OLD Zip Code</Label>
              <Input id="oldZip" required />
            </div>
          </div>
        </div>

        {/* New Address */}
        <div className="bg-[hsl(var(--section-bg))] p-6">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Enter Your New Address</h2>
          <div>
            <Label htmlFor="newAddress">NEW Address: Include your apt. or suite number if appropriate</Label>
            <Input id="newAddress" className="mt-2" required />
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div>
              <Label htmlFor="newCity">NEW City</Label>
              <Input id="newCity" required />
            </div>
            <div>
              <Label htmlFor="newState">NEW State</Label>
              <Select required>
                <SelectTrigger id="newState">
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  {US_STATES.map((state) => (
                    <SelectItem key={state} value={state.toLowerCase()}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="newZip">NEW zip code</Label>
              <Input id="newZip" required />
            </div>
          </div>
          <div className="flex items-center space-x-2 mt-4">
            <Checkbox 
              id="newConstruction" 
              checked={newConstruction}
              onCheckedChange={(checked) => setNewConstruction(checked as boolean)}
            />
            <Label htmlFor="newConstruction" className="text-sm cursor-pointer">
              This residence was built in the last 6 Months.
            </Label>
          </div>
        </div>

        {/* Submit */}
        <div className="p-6 flex flex-col items-center">
          <Button type="submit" size="lg" className="bg-[hsl(var(--section-header))] hover:bg-[hsl(var(--section-header))]/90">
            Begin: Address Change
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            By checking this button you agree to the site's{" "}
            <a href="/terms" className="text-primary hover:underline">
              Terms and Conditions
            </a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default AddressForm;

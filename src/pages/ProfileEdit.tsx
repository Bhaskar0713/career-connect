import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Phone, FileText, Save, Upload, Loader2, Building2, Briefcase, Search } from "lucide-react";
import { motion } from "framer-motion";

const ProfileEdit = () => {
  const { user, profile, roles } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    full_name: "", bio: "", location: "", phone: "", company_name: "",
  });
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  const isRecruiter = roles.includes("recruiter");
  const isSeeker = roles.includes("seeker");

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || "",
        bio: profile.bio || "",
        location: profile.location || "",
        phone: profile.phone || "",
        company_name: profile.company_name || "",
      });
      setResumeUrl(profile.resume_url);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({ ...form, resume_url: resumeUrl })
      .eq("user_id", user.id);
    if (error) toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    else toast({ title: "Profile updated!" });
    setLoading(false);
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.type !== "application/pdf") { toast({ title: "Only PDF files allowed", variant: "destructive" }); return; }
    if (file.size > 5 * 1024 * 1024) { toast({ title: "File must be under 5MB", variant: "destructive" }); return; }

    setUploading(true);
    const filePath = `${user.id}/${Date.now()}_${file.name}`;
    const { error } = await supabase.storage.from("resumes").upload(filePath, file, { upsert: true });
    if (error) toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    else {
      const { data: urlData } = supabase.storage.from("resumes").getPublicUrl(filePath);
      setResumeUrl(urlData.publicUrl);
      toast({ title: "Resume uploaded!" });
    }
    setUploading(false);
  };

  const initials = form.full_name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="border-b border-border/50 bg-card/50 section-pattern">
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight font-display">Edit Profile</h1>
              <Badge variant="secondary" className="flex items-center gap-1.5">
                {isRecruiter ? <Briefcase className="h-3 w-3" /> : <Search className="h-3 w-3" />}
                {isRecruiter ? "Recruiter" : "Job Seeker"}
              </Badge>
            </div>
            <p className="mt-1 text-muted-foreground">
              {isRecruiter
                ? "Keep your company profile updated to attract top talent"
                : "Keep your profile up to date to attract employers"}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <div className="space-y-5">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg font-display">Personal Information</CardTitle>
                <CardDescription>Your public-facing details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 shadow-md">
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold font-display">
                      {initials || <User className="h-6 w-6" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Label htmlFor="full_name">Full Name</Label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="full_name" className="pl-9" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Your name" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="bio">
                    {isRecruiter ? "About You / Company" : "Bio"}
                  </Label>
                  <Textarea
                    id="bio"
                    className="mt-1"
                    rows={4}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    placeholder={isRecruiter
                      ? "Tell candidates about yourself, your company culture, and what makes your team special..."
                      : "Tell employers about yourself, your experience, and what you're looking for..."}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg font-display">
                  {isRecruiter ? "Company & Contact" : "Contact & Location"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isRecruiter && (
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <div className="relative mt-1">
                      <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="company" className="pl-9" value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} placeholder="Your company name" />
                    </div>
                  </div>
                )}
                <div>
                  <Label htmlFor="location">Location</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="location" className="pl-9" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, Country" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="phone" className="pl-9" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 9876543210" />
                  </div>
                </div>
                {isSeeker && (
                  <div>
                    <Label htmlFor="company">Company (optional)</Label>
                    <div className="relative mt-1">
                      <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="company" className="pl-9" value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} placeholder="Current or target company" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Resume section - only for seekers */}
          {isSeeker && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg font-display">Resume</CardTitle>
                  <CardDescription>Upload your resume as a PDF (max 5MB)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      {resumeUrl ? (
                        <p className="text-sm font-medium text-success">Resume uploaded ✓</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">No resume uploaded yet</p>
                      )}
                    </div>
                    <Label htmlFor="resume-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 rounded-lg border border-border/50 px-3 py-2 text-sm font-medium hover:bg-muted transition-colors">
                        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                        {uploading ? "Uploading..." : "Upload"}
                      </div>
                      <input id="resume-upload" type="file" accept=".pdf" className="hidden" onChange={handleResumeUpload} disabled={uploading} />
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: isSeeker ? 0.4 : 0.3 }}>
            <Button onClick={handleSave} disabled={loading} className="w-full gradient-primary shadow-md" size="lg">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
              {loading ? "Saving..." : "Save Profile"}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;

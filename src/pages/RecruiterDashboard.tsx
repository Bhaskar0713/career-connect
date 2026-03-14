import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Briefcase, Users, Calendar, Gift, Plus, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

const statusColors: Record<string, string> = {
  pending: "bg-muted text-muted-foreground",
  reviewed: "bg-primary/10 text-primary",
  interview: "bg-accent/10 text-accent-foreground",
  offered: "bg-success/10 text-success",
  rejected: "bg-destructive/10 text-destructive",
};

const RecruiterDashboard = () => {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    title: "", company: "", location: "", type: "Full-time",
    salary_min: "", salary_max: "", description: "", requirements: "",
  });

  const { data: myJobs = [], isLoading: jobsLoading } = useQuery({
    queryKey: ["recruiter-jobs", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("recruiter_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const { data: applications = [] } = useQuery({
    queryKey: ["recruiter-applications", user?.id],
    queryFn: async () => {
      const jobIds = myJobs.map(j => j.id);
      if (jobIds.length === 0) return [];
      const { data, error } = await supabase
        .from("applications")
        .select("*, jobs(title), profiles:seeker_id(full_name)")
        .in("job_id", jobIds)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: myJobs.length > 0,
  });

  // Realtime subscription for new applications
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel('recruiter-apps')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'applications' }, () => {
        queryClient.invalidateQueries({ queryKey: ["recruiter-applications"] });
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user, queryClient]);

  const postJob = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("jobs").insert({
        recruiter_id: user!.id,
        title: form.title,
        company: form.company,
        location: form.location,
        type: form.type,
        salary_min: form.salary_min ? parseInt(form.salary_min) : null,
        salary_max: form.salary_max ? parseInt(form.salary_max) : null,
        description: form.description,
        requirements: form.requirements.split(",").map(r => r.trim()).filter(Boolean),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Job posted successfully!" });
      queryClient.invalidateQueries({ queryKey: ["recruiter-jobs"] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      setDialogOpen(false);
      setForm({ title: "", company: "", location: "", type: "Full-time", salary_min: "", salary_max: "", description: "", requirements: "" });
    },
    onError: (err: Error) => {
      toast({ title: "Failed to post job", description: err.message, variant: "destructive" });
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("applications").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recruiter-applications"] });
      toast({ title: "Status updated" });
    },
  });

  const interviewCount = applications.filter(a => a.status === "interview").length;
  const offeredCount = applications.filter(a => a.status === "offered").length;

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 section-pattern">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight font-display">
                Recruiter Dashboard{profile?.full_name ? ` · ${profile.full_name.split(" ")[0]}` : ""}
              </h1>
              <p className="mt-1 text-muted-foreground">Manage your job listings and candidates</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gradient-primary shadow-md"><Plus className="mr-1.5 h-4 w-4" /> Post Job</Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-display">Post a New Job</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Senior Frontend Engineer" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="TechFlow Inc." required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="San Francisco, CA" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Full-time">Full-time</SelectItem>
                          <SelectItem value="Part-time">Part-time</SelectItem>
                          <SelectItem value="Contract">Contract</SelectItem>
                          <SelectItem value="Remote">Remote</SelectItem>
                          <SelectItem value="Internship">Internship</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Min Salary ($)</Label>
                      <Input type="number" value={form.salary_min} onChange={e => setForm(f => ({ ...f, salary_min: e.target.value }))} placeholder="100000" />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Salary ($)</Label>
                      <Input type="number" value={form.salary_max} onChange={e => setForm(f => ({ ...f, salary_max: e.target.value }))} placeholder="150000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the role, responsibilities, and team..." rows={4} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Requirements (comma-separated)</Label>
                    <Input value={form.requirements} onChange={e => setForm(f => ({ ...f, requirements: e.target.value }))} placeholder="React, TypeScript, 3+ years experience" />
                  </div>
                  <Button className="w-full gradient-primary" onClick={() => postJob.mutate()} disabled={postJob.isPending || !form.title || !form.company || !form.location || !form.description}>
                    {postJob.isPending ? "Posting..." : "Post Job"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Active Jobs" value={myJobs.filter(j => j.is_active).length} icon={Briefcase} index={0} />
          <StatCard title="Total Applicants" value={applications.length} icon={Users} index={1} />
          <StatCard title="Interviews" value={interviewCount} icon={Calendar} index={2} />
          <StatCard title="Offers Extended" value={offeredCount} icon={Gift} index={3} />
        </div>

        {/* My Jobs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="mt-6 glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-display">My Job Listings</CardTitle>
              <Badge variant="secondary">{myJobs.length} jobs</Badge>
            </CardHeader>
            <CardContent>
              {jobsLoading ? (
                <div className="space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
              ) : myJobs.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Posted</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {myJobs.map((job) => (
                        <TableRow key={job.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">{job.title}</TableCell>
                          <TableCell><Badge variant="secondary">{job.type}</Badge></TableCell>
                          <TableCell className="text-muted-foreground">{job.location}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}
                          </TableCell>
                          <TableCell>
                            <Badge variant={job.is_active ? "default" : "secondary"} className={job.is_active ? "bg-success/10 text-success border-success/20" : ""}>
                              {job.is_active ? "Active" : "Inactive"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted mb-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium">No jobs posted yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">Click "Post Job" to create your first listing</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Candidates */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="mt-6 glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-display">Candidates Pipeline</CardTitle>
              {applications.length > 0 && <Badge variant="secondary">{applications.length} applicants</Badge>}
            </CardHeader>
            <CardContent>
              {applications.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Applicant</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead>Applied</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.map((app) => (
                        <TableRow key={app.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">{(app as any).profiles?.full_name ?? "Unknown"}</TableCell>
                          <TableCell className="text-muted-foreground">{(app as any).jobs?.title ?? "—"}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${statusColors[app.status] || ""} capitalize`} variant="secondary">{app.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <Select value={app.status} onValueChange={(v) => updateStatus.mutate({ id: app.id, status: v })}>
                              <SelectTrigger className="h-8 w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="reviewed">Reviewed</SelectItem>
                                <SelectItem value="interview">Interview</SelectItem>
                                <SelectItem value="offered">Offered</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <p className="py-6 text-center text-sm text-muted-foreground">No applications yet. Post jobs to start receiving candidates.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;

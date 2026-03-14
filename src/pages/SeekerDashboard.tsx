import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/StatCard";
import { JobCard } from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Briefcase, Bookmark, Eye, CalendarCheck, User, ArrowRight, Search } from "lucide-react";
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

const SeekerDashboard = () => {
  const { user, profile } = useAuth();

  const { data: applications = [], isLoading: appsLoading } = useQuery({
    queryKey: ["my-applications", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("applications")
        .select("*, jobs(title, company)")
        .eq("seeker_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const { data: savedJobs = [] } = useQuery({
    queryKey: ["saved-jobs", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("saved_jobs")
        .select("*, jobs(*)")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const { data: recommendedJobs = [] } = useQuery({
    queryKey: ["recommended-jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(3);
      if (error) throw error;
      return data;
    },
  });

  const profileCompletion = profile
    ? [profile.full_name, profile.bio, profile.location, profile.phone, profile.resume_url]
        .filter(Boolean).length * 20
    : 0;

  const interviewCount = applications.filter(a => a.status === "interview").length;

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 section-pattern">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold tracking-tight font-display">
              Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}! 👋
            </h1>
            <p className="mt-1 text-muted-foreground">Track your job search progress</p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Applied Jobs" value={applications.length} icon={Briefcase} index={0} />
          <StatCard title="Saved Jobs" value={savedJobs.length} icon={Bookmark} index={1} />
          <StatCard title="Profile Views" value="—" icon={Eye} index={2} />
          <StatCard title="Interview Invites" value={interviewCount} icon={CalendarCheck} index={3} />
        </div>

        {/* Profile completion */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="mt-6 glass-card">
            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Profile Completion</p>
                  <p className="text-sm font-bold text-primary">{profileCompletion}%</p>
                </div>
                <Progress value={profileCompletion} className="mt-2 h-2" />
                {profileCompletion < 100 && (
                  <p className="mt-1.5 text-xs text-muted-foreground">Complete your profile to stand out to recruiters</p>
                )}
              </div>
              <Button asChild variant="outline" size="sm" className="shrink-0">
                <Link to="/profile/edit">Edit Profile</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Applications */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="mt-6 glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-display">My Applications</CardTitle>
              {applications.length > 0 && (
                <Badge variant="secondary">{applications.length} total</Badge>
              )}
            </CardHeader>
            <CardContent>
              {appsLoading ? (
                <div className="space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
              ) : applications.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Job Title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Applied</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.map((app) => (
                        <TableRow key={app.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">{(app as any).jobs?.title ?? "—"}</TableCell>
                          <TableCell className="text-muted-foreground">{(app as any).jobs?.company ?? "—"}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${statusColors[app.status] || ""} capitalize`} variant="secondary">
                              {app.status}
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
                    <Search className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium">No applications yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">Start browsing jobs to apply</p>
                  <Button variant="outline" size="sm" className="mt-3" asChild>
                    <Link to="/jobs">Browse Jobs <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommended */}
        {recommendedJobs.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold font-display">Recommended for You</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/jobs">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedJobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SeekerDashboard;

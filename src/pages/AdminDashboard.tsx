import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Briefcase, FileText, Building2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

const AdminDashboard = () => {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [usersRes, jobsRes, appsRes, recruitersRes] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("jobs").select("id", { count: "exact", head: true }),
        supabase.from("applications").select("id", { count: "exact", head: true }),
        supabase.from("user_roles").select("id", { count: "exact", head: true }).eq("role", "recruiter"),
      ]);
      return {
        totalUsers: usersRes.count ?? 0,
        totalJobs: jobsRes.count ?? 0,
        totalApplications: appsRes.count ?? 0,
        activeRecruiters: recruitersRes.count ?? 0,
      };
    },
  });

  const { data: recentJobs = [], isLoading: jobsLoading } = useQuery({
    queryKey: ["admin-recent-jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="border-b border-border/50 bg-card/50 section-pattern">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold tracking-tight font-display">Admin Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Platform overview and management</p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsLoading ? (
            [...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)
          ) : (
            <>
              <StatCard title="Total Users" value={stats?.totalUsers ?? 0} icon={Users} index={0} />
              <StatCard title="Total Jobs" value={stats?.totalJobs ?? 0} icon={Briefcase} index={1} />
              <StatCard title="Applications" value={stats?.totalApplications ?? 0} icon={FileText} index={2} />
              <StatCard title="Recruiters" value={stats?.activeRecruiters ?? 0} icon={Building2} index={3} />
            </>
          )}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg font-display">Recent Job Listings</CardTitle>
              </CardHeader>
              <CardContent>
                {jobsLoading ? (
                  <div className="space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Company</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Posted</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentJobs.map((job) => (
                          <TableRow key={job.id} className="hover:bg-muted/50">
                            <TableCell className="font-medium">{job.title}</TableCell>
                            <TableCell className="text-muted-foreground">{job.company}</TableCell>
                            <TableCell><Badge variant="secondary">{job.type}</Badge></TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}
                            </TableCell>
                          </TableRow>
                        ))}
                        {recentJobs.length === 0 && (
                          <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-6">No jobs yet</TableCell></TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg font-display">Platform Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Server Uptime", value: "99.98%", color: "bg-success" },
                  { label: "Avg Response Time", value: "142ms", color: "bg-primary" },
                  { label: "Error Rate", value: "0.02%", color: "bg-success" },
                  { label: "Active Sessions", value: "—", color: "bg-accent" },
                ].map((m) => (
                  <div key={m.label} className="flex items-center justify-between rounded-xl border border-border/50 bg-card/50 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className={`h-2.5 w-2.5 rounded-full ${m.color}`} />
                      <span className="text-sm">{m.label}</span>
                    </div>
                    <span className="text-sm font-semibold">{m.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

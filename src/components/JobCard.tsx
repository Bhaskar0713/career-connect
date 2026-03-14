import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, DollarSign, Bookmark, BookmarkCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Tables } from "@/integrations/supabase/types";
import { formatDistanceToNow } from "date-fns";

interface JobCardProps {
  job: Tables<"jobs">;
  index?: number;
}

const typeColors: Record<string, string> = {
  "Full-time": "bg-primary/10 text-primary border-primary/20",
  "Part-time": "bg-accent/10 text-accent-foreground border-accent/20",
  "Contract": "bg-warning/10 text-warning border-warning/20",
  "Remote": "bg-info/10 text-info border-info/20",
  "Internship": "bg-secondary text-secondary-foreground border-border",
};

export function JobCard({ job, index = 0 }: JobCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: isSaved } = useQuery({
    queryKey: ["saved-job", job.id, user?.id],
    queryFn: async () => {
      if (!user) return false;
      const { data } = await supabase
        .from("saved_jobs")
        .select("id")
        .eq("user_id", user.id)
        .eq("job_id", job.id)
        .maybeSingle();
      return !!data;
    },
    enabled: !!user,
  });

  const toggleSave = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");
      if (isSaved) {
        await supabase.from("saved_jobs").delete().eq("user_id", user.id).eq("job_id", job.id);
      } else {
        await supabase.from("saved_jobs").insert({ user_id: user.id, job_id: job.id });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-job", job.id] });
      queryClient.invalidateQueries({ queryKey: ["saved-jobs"] });
      toast({ title: isSaved ? "Job unsaved" : "Job saved!" });
    },
  });

  const salary = job.salary_min && job.salary_max
    ? `₹${(job.salary_min / 100000).toFixed(1)}L – ₹${(job.salary_max / 100000).toFixed(1)}L`
    : job.salary_min ? `From ₹${(job.salary_min / 100000).toFixed(1)}L` : null;

  const posted = formatDistanceToNow(new Date(job.created_at), { addSuffix: true });
  const logo = job.company.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: "easeOut" }}
    >
      <Link to={`/jobs/${job.id}`} className="block">
        <div className="glass-card group relative overflow-hidden rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20">
          {user && (
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSave.mutate(); }}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
            >
              {isSaved ? <BookmarkCheck className="h-4 w-4 fill-primary text-primary" /> : <Bookmark className="h-4 w-4" />}
            </button>
          )}
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-primary text-xs font-bold text-primary-foreground shadow-sm">
              {logo}
            </div>
            <div className="min-w-0 flex-1 pr-6">
              <h3 className="font-display font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                {job.title}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{job.company}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {job.location}
            </span>
            {salary && (
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <DollarSign className="h-3.5 w-3.5 text-success" /> {salary}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {posted}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={typeColors[job.type] || ""}>
              {job.type}
            </Badge>
            {job.requirements?.slice(0, 3).map((req) => (
              <Badge key={req} variant="secondary" className="text-xs font-normal">
                {req}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

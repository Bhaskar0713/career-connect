import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  ArrowLeft,
  CheckCircle2,
  Send,
  Building2,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, roles } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [coverLetter, setCoverLetter] = useState("");
  const [applyOpen, setApplyOpen] = useState(false);

  const { data: job, isLoading } = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: hasApplied } = useQuery({
    queryKey: ["has-applied", id, user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("applications")
        .select("id")
        .eq("job_id", id!)
        .eq("seeker_id", user!.id)
        .maybeSingle();
      return !!data;
    },
    enabled: !!user && !!id,
  });

  const { data: isSaved } = useQuery({
    queryKey: ["saved-job", id, user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("saved_jobs")
        .select("id")
        .eq("user_id", user!.id)
        .eq("job_id", id!)
        .maybeSingle();
      return !!data;
    },
    enabled: !!user && !!id,
  });

  const applyMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("applications").insert({
        job_id: id!,
        seeker_id: user!.id,
        cover_letter: coverLetter || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Application submitted!" });
      setApplyOpen(false);
      setCoverLetter("");
      queryClient.invalidateQueries({ queryKey: ["has-applied", id] });
    },
    onError: (err: Error) => {
      toast({ title: "Application failed", description: err.message, variant: "destructive" });
    },
  });

  const toggleSave = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");
      if (isSaved) {
        await supabase.from("saved_jobs").delete().eq("user_id", user.id).eq("job_id", id!);
      } else {
        await supabase.from("saved_jobs").insert({ user_id: user.id, job_id: id! });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-job", id] });
      queryClient.invalidateQueries({ queryKey: ["saved-jobs"] });
      toast({ title: isSaved ? "Job unsaved" : "Job saved!" });
    },
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-lg font-semibold">Job not found</p>
        <Button asChild variant="ghost" className="mt-4">
          <Link to="/jobs"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs</Link>
        </Button>
      </div>
    );
  }

  const salary =
    job.salary_min && job.salary_max
      ? `$${(job.salary_min / 1000).toFixed(0)}K – $${(job.salary_max / 1000).toFixed(0)}K`
      : job.salary_min
      ? `From $${(job.salary_min / 1000).toFixed(0)}K`
      : null;

  const logo = job.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isSeeker = roles.includes("seeker");

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/jobs"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs</Link>
      </Button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
            {logo}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{job.title}</h1>
            <div className="mt-1 flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <Link to={`/recruiter/${job.recruiter_id}`} className="font-medium hover:text-primary transition-colors underline-offset-2 hover:underline">
                {job.company}
              </Link>
            </div>
          </div>
        </div>

        {/* Meta pills */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
            <MapPin className="h-3.5 w-3.5" /> {job.location}
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
            <Briefcase className="h-3.5 w-3.5" /> {job.type}
          </Badge>
          {salary && (
            <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
              <DollarSign className="h-3.5 w-3.5" /> {salary}
            </Badge>
          )}
          <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
            <Clock className="h-3.5 w-3.5" /> {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}
          </Badge>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {user && isSeeker && (
            hasApplied ? (
              <Button disabled className="gap-2">
                <CheckCircle2 className="h-4 w-4" /> Applied
              </Button>
            ) : (
              <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Send className="h-4 w-4" /> Apply Now
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Apply to {job.title}</DialogTitle>
                    <DialogDescription>at {job.company}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-2">
                    <div>
                      <label className="text-sm font-medium">Cover Letter (optional)</label>
                      <Textarea
                        className="mt-1"
                        rows={5}
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        placeholder="Why are you a great fit for this role?"
                      />
                    </div>
                    <Button
                      onClick={() => applyMutation.mutate()}
                      disabled={applyMutation.isPending}
                      className="w-full"
                    >
                      {applyMutation.isPending ? "Submitting..." : "Submit Application"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )
          )}
          {user && (
            <Button variant="outline" className="gap-2" onClick={() => toggleSave.mutate()}>
              {isSaved ? <BookmarkCheck className="h-4 w-4 fill-primary text-primary" /> : <Bookmark className="h-4 w-4" />}
              {isSaved ? "Saved" : "Save Job"}
            </Button>
          )}
          {!user && (
            <Button asChild>
              <Link to="/login">Sign in to Apply</Link>
            </Button>
          )}
        </div>

        {/* Description */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold mb-3">Job Description</h2>
            <p className="text-muted-foreground whitespace-pre-line leading-relaxed">{job.description}</p>
          </CardContent>
        </Card>

        {/* Requirements */}
        {job.requirements && job.requirements.length > 0 && (
          <Card className="mt-4">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold mb-3">Requirements</h2>
              <ul className="space-y-2">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
};

export default JobDetail;

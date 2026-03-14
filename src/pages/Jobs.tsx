import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JobCard } from "@/components/JobCard";
import { Search, SlidersHorizontal, Briefcase, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const jobTypes = ["Full-time", "Part-time", "Contract", "Remote", "Internship"];

const Jobs = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [typeFilter, setTypeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("");
  const [page, setPage] = useState(1);
  const JOBS_PER_PAGE = 12;
  const { t } = useLanguage();

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const s = search.toLowerCase();
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(s) ||
        job.company.toLowerCase().includes(s) ||
        job.location.toLowerCase().includes(s) ||
        job.requirements?.some(r => r.toLowerCase().includes(s));
      const matchesType = typeFilter === "all" || job.type === typeFilter;
      const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return matchesSearch && matchesType && matchesLocation;
    });
  }, [jobs, search, typeFilter, locationFilter]);

  const hasFilters = search || typeFilter !== "all" || locationFilter;

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setLocationFilter("");
    setPage(1);
  };

  const totalPages = Math.ceil(filtered.length / JOBS_PER_PAGE);
  if (page > totalPages && totalPages > 0) setPage(1);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="border-b border-border/50 bg-card/50 section-pattern">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-primary-foreground">
                <Briefcase className="h-5 w-5" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight font-display">{t("jobs.title")}</h1>
            </div>
            <p className="text-muted-foreground">
              {isLoading ? "Loading opportunities..." : `${filtered.length} opportunities available`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card mb-6 flex flex-col gap-3 rounded-xl p-4 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("jobs.searchPlaceholder")}
              className="pl-9 bg-transparent border-0 shadow-none focus-visible:ring-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Input
              placeholder={t("jobs.locationPlaceholder")}
              className="w-full sm:w-[160px]"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("jobs.allTypes")}</SelectItem>
                {jobTypes.map(tp => <SelectItem key={tp} value={tp}>{tp}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {hasFilters && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">{t("jobs.activeFilters")}</span>
            {search && <Badge variant="secondary" className="gap-1">{search} <X className="h-3 w-3 cursor-pointer" onClick={() => setSearch("")} /></Badge>}
            {typeFilter !== "all" && <Badge variant="secondary" className="gap-1">{typeFilter} <X className="h-3 w-3 cursor-pointer" onClick={() => setTypeFilter("all")} /></Badge>}
            {locationFilter && <Badge variant="secondary" className="gap-1">{locationFilter} <X className="h-3 w-3 cursor-pointer" onClick={() => setLocationFilter("")} /></Badge>}
            <button className="text-xs text-primary hover:underline" onClick={clearFilters}>{t("jobs.clearAll")}</button>
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE).map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </div>
            {filtered.length > JOBS_PER_PAGE && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                  <ChevronLeft className="mr-1 h-4 w-4" />{t("jobs.previous")}
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .map((p, idx, arr) => (
                      <span key={p} className="flex items-center">
                        {idx > 0 && arr[idx - 1] !== p - 1 && <span className="px-1 text-muted-foreground">…</span>}
                        <Button
                          variant={p === page ? "default" : "ghost"}
                          size="sm"
                          className={`h-8 w-8 p-0 ${p === page ? "gradient-primary" : ""}`}
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </Button>
                      </span>
                    ))}
                </div>
                <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                  {t("jobs.next")}<ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 py-20 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
              <Search className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold font-display">{t("jobs.noJobs")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("jobs.adjustSearch")}</p>
            <Button variant="outline" className="mt-5" onClick={clearFilters}>
              {t("jobs.clearFilters")}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Jobs;

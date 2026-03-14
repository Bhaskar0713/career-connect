import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { JobCard } from "@/components/JobCard";
import {
  Search, ArrowRight, Briefcase, Users, Building2, TrendingUp,
  Code, PenTool, BarChart3, Stethoscope, GraduationCap, Megaphone,
  CheckCircle2, FileText, Send, Shield, Zap, Globe
} from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { HiringCompanies } from "@/components/HiringCompanies";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  const [searchVal, setSearchVal] = useState("");
  const navigate = useNavigate();
  const { t } = useLanguage();

  const { data: featuredJobs = [], isLoading } = useQuery({
    queryKey: ["featured-jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(6);
      if (error) throw error;
      return data;
    },
  });

  const { data: jobStats } = useQuery({
    queryKey: ["job-stats"],
    queryFn: async () => {
      const { count: jobCount } = await supabase.from("jobs").select("*", { count: "exact", head: true }).eq("is_active", true);
      const { data: companies } = await supabase.from("jobs").select("company").eq("is_active", true);
      const uniqueCompanies = new Set(companies?.map(j => j.company)).size;
      const { count: applicationCount } = await supabase.from("applications").select("*", { count: "exact", head: true });
      const { count: placementCount } = await supabase.from("applications").select("*", { count: "exact", head: true }).eq("status", "offered");
      return { jobs: jobCount || 0, companies: uniqueCompanies, applications: applicationCount || 0, placements: placementCount || 0 };
    },
  });

  const stats = [
    { icon: Briefcase, label: t("stats.activeJobs"), value: jobStats ? `${jobStats.jobs.toLocaleString()}+` : "—" },
    { icon: Users, label: t("stats.candidates"), value: jobStats ? `${jobStats.applications.toLocaleString()}+` : "—" },
    { icon: Building2, label: t("stats.companies"), value: jobStats ? `${jobStats.companies.toLocaleString()}+` : "—" },
    { icon: TrendingUp, label: t("stats.placements"), value: jobStats ? `${jobStats.placements.toLocaleString()}+` : "—" },
  ];

  const categories = [
    { icon: Code, label: t("categories.technology"), count: "1,200+" },
    { icon: PenTool, label: t("categories.design"), count: "340+" },
    { icon: BarChart3, label: t("categories.marketing"), count: "520+" },
    { icon: Stethoscope, label: t("categories.healthcare"), count: "410+" },
    { icon: GraduationCap, label: t("categories.education"), count: "280+" },
    { icon: Megaphone, label: t("categories.sales"), count: "630+" },
  ];

  const steps = [
    { icon: FileText, title: t("howItWorks.step1.title"), desc: t("howItWorks.step1.desc") },
    { icon: Search, title: t("howItWorks.step2.title"), desc: t("howItWorks.step2.desc") },
    { icon: Send, title: t("howItWorks.step3.title"), desc: t("howItWorks.step3.desc") },
  ];

  const features = [
    { icon: Shield, title: "Verified Companies", desc: "Every listing verified for authenticity and legitimacy." },
    { icon: Zap, title: "AI-Powered Matching", desc: "Smart algorithms match you with the right opportunities." },
    { icon: Globe, title: "Global Opportunities", desc: "Access positions from companies across the world." },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs${searchVal ? `?q=${encodeURIComponent(searchVal)}` : ""}`);
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 section-pattern" />
        <div className="absolute top-20 right-[10%] h-72 w-72 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-10 left-[5%] h-48 w-48 rounded-full bg-accent/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-soft" />
              {t("hero.badge")}
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-display leading-[1.1]">
              {t("hero.title1")}{" "}
              <span className="gradient-text">{t("hero.title2")}</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground max-w-2xl">
              {t("hero.subtitle")}
            </p>
            <form onSubmit={handleSearch} className="mt-8 flex gap-2 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={t("hero.search")}
                  className="h-12 pl-10 bg-card/80 backdrop-blur-sm border-border/50 shadow-sm"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="h-12 px-6 gradient-primary shadow-lg hover:shadow-xl transition-shadow">
                {t("hero.searchBtn")} <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </form>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Free to use</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> No spam</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Verified listings</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                <Link to="/jobs" className="group rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 text-center block transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg">
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <s.icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold font-display sm:text-3xl">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Feature Strip */}
      <section className="border-t border-border/50 bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <feat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm">{feat.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-display">{t("categories.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("categories.subtitle")}</p>
          </motion.div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat, i) => (
              <motion.div key={cat.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link
                  to="/jobs"
                  className="flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <cat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{cat.label}</p>
                    <p className="text-xs text-muted-foreground">{cat.count} jobs</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="border-t border-border/50 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-display">{t("featured.title")}</h2>
              <p className="mt-1.5 text-muted-foreground">{t("featured.subtitle")}</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <Link to="/jobs">{t("featured.viewAll")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? [...Array(3)].map((_, i) => <Skeleton key={i} className="h-52 rounded-xl" />)
              : featuredJobs.map((job, i) => <JobCard key={job.id} job={job} index={i} />)
            }
            {!isLoading && featuredJobs.length === 0 && (
              <p className="col-span-full py-12 text-center text-muted-foreground">
                {t("featured.noJobs")}
              </p>
            )}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Button variant="outline" asChild>
              <Link to="/jobs">{t("featured.viewAll")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Top Hiring Companies */}
      <HiringCompanies />

      {/* How it Works */}
      <section className="border-t border-border/50 section-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-display">{t("howItWorks.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("howItWorks.subtitle")}</p>
          </motion.div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-xl border border-border/50 bg-card p-6 text-center"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-xs font-bold text-primary-foreground shadow-md">
                    {i + 1}
                  </div>
                </div>
                <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-display font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-t border-border/50 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/50 bg-card p-8 sm:p-12 text-center"
          >
            <div className="mx-auto flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-5 w-5 text-warning fill-warning" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <blockquote className="text-lg sm:text-xl font-medium italic text-foreground max-w-2xl mx-auto">
              "JobVault helped me land my dream role in just 2 weeks. The platform is intuitive and the quality of listings is exceptional."
            </blockquote>
            <div className="mt-4">
              <p className="font-semibold font-display">Priya Sharma</p>
              <p className="text-sm text-muted-foreground">Senior Product Designer at Flipkart</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden gradient-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold sm:text-4xl font-display">{t("cta.title")}</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl mx-auto">
              {t("cta.subtitle")}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <Button size="lg" variant="secondary" className="shadow-lg" asChild>
                <Link to="/register">
                  <CheckCircle2 className="mr-2 h-4 w-4" />{t("cta.createAccount")}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/jobs">{t("cta.browseJobs")}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;

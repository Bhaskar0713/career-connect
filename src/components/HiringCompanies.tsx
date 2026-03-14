import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Building2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: "easeOut" as const },
  }),
};

interface Company {
  name: string;
  url: string;
  industry: string;
  tagline: string;
}

const companies: Company[] = [
  // Global Tech Giants
  { name: "Google", url: "https://careers.google.com", industry: "Technology", tagline: "Build for everyone" },
  { name: "Microsoft", url: "https://careers.microsoft.com", industry: "Technology", tagline: "Empower every person" },
  { name: "Amazon", url: "https://www.amazon.jobs", industry: "Technology", tagline: "Work hard. Have fun." },
  { name: "Apple", url: "https://jobs.apple.com", industry: "Technology", tagline: "Do your life's best work" },
  { name: "Meta", url: "https://www.metacareers.com", industry: "Technology", tagline: "Move fast together" },
  { name: "Netflix", url: "https://jobs.netflix.com", industry: "Technology", tagline: "Entertainment reimagined" },
  { name: "Salesforce", url: "https://www.salesforce.com/company/careers", industry: "Technology", tagline: "The #1 CRM platform" },
  { name: "Adobe", url: "https://www.adobe.com/careers.html", industry: "Technology", tagline: "Creativity for all" },
  { name: "Oracle", url: "https://www.oracle.com/careers", industry: "Technology", tagline: "Build the future" },
  { name: "IBM", url: "https://www.ibm.com/careers", industry: "Technology", tagline: "Let's create" },
  { name: "SAP", url: "https://www.sap.com/about/careers.html", industry: "Technology", tagline: "Help the world run better" },
  { name: "Intel", url: "https://www.intel.com/content/www/us/en/jobs/jobs-at-intel.html", industry: "Technology", tagline: "Technology that matters" },
  // Indian IT
  { name: "TCS", url: "https://www.tcs.com/careers", industry: "IT Services", tagline: "Building on belief" },
  { name: "Infosys", url: "https://www.infosys.com/careers", industry: "IT Services", tagline: "Navigate your next" },
  { name: "Wipro", url: "https://careers.wipro.com", industry: "IT Services", tagline: "Spirit of being" },
  { name: "HCL Tech", url: "https://www.hcltech.com/careers", industry: "IT Services", tagline: "Supercharging progress" },
  { name: "Cognizant", url: "https://careers.cognizant.com", industry: "IT Services", tagline: "Intuition engineered" },
  { name: "Tech Mahindra", url: "https://careers.techmahindra.com", industry: "IT Services", tagline: "Connected world" },
  { name: "L&T Infotech", url: "https://www.ltimindtree.com/careers", industry: "IT Services", tagline: "Transform together" },
  { name: "Mphasis", url: "https://www.mphasis.com/home/careers.html", industry: "IT Services", tagline: "Applied intelligence" },
  // Consulting
  { name: "Accenture", url: "https://www.accenture.com/in-en/careers", industry: "Consulting", tagline: "Let there be change" },
  { name: "Deloitte", url: "https://www2.deloitte.com/us/en/careers.html", industry: "Consulting", tagline: "Making an impact" },
  { name: "PwC", url: "https://www.pwc.com/gx/en/careers.html", industry: "Consulting", tagline: "Build trust in society" },
  { name: "EY", url: "https://www.ey.com/en_in/careers", industry: "Consulting", tagline: "Building a better world" },
  { name: "KPMG", url: "https://home.kpmg/xx/en/home/careers.html", industry: "Consulting", tagline: "Inspire confidence" },
  { name: "McKinsey", url: "https://www.mckinsey.com/careers", industry: "Consulting", tagline: "Solve important problems" },
  // E-commerce & Startups
  { name: "Flipkart", url: "https://www.flipkartcareers.com", industry: "E-Commerce", tagline: "India's shopping hub" },
  { name: "Swiggy", url: "https://careers.swiggy.com", industry: "E-Commerce", tagline: "Delivering delight" },
  { name: "Zomato", url: "https://www.zomato.com/careers", industry: "E-Commerce", tagline: "Better food for more" },
  { name: "Razorpay", url: "https://razorpay.com/jobs", industry: "Fintech", tagline: "Power payments" },
  { name: "PhonePe", url: "https://www.phonepe.com/careers", industry: "Fintech", tagline: "India goes digital" },
  { name: "CRED", url: "https://careers.cred.club", industry: "Fintech", tagline: "Rewarding good habits" },
  // Banking & Finance
  { name: "HDFC Bank", url: "https://www.hdfcbank.com/personal/about-us/careers", industry: "Banking", tagline: "We understand your world" },
  { name: "ICICI Bank", url: "https://www.icicicareers.com", industry: "Banking", tagline: "Khayal Aapka" },
  { name: "Goldman Sachs", url: "https://www.goldmansachs.com/careers", industry: "Banking", tagline: "Progress for all" },
  { name: "JP Morgan", url: "https://careers.jpmorgan.com", industry: "Banking", tagline: "Make your impact" },
];

const industries = ["All", ...Array.from(new Set(companies.map(c => c.industry)))];

export function HiringCompanies() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? companies : companies.filter(c => c.industry === activeFilter);

  return (
    <section className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Building2 className="h-4 w-4" />
            Trusted by leading organizations
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display">
            Apply Directly at{" "}
            <span className="gradient-text">Top Companies</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Access official career portals of 35+ leading companies across industries. Click to explore open positions directly.
          </p>
        </motion.div>

        {/* Industry Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setActiveFilter(ind)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeFilter === ind
                  ? "gradient-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Companies Grid */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((company, i) => (
            <motion.a
              key={company.name}
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group relative flex items-center gap-4 rounded-xl border border-border/50 bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-sm text-primary font-display">
                {company.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm font-display group-hover:text-primary transition-colors truncate">
                  {company.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">{company.tagline}</p>
                <span className="inline-block mt-1 text-[10px] font-medium rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                  {company.industry}
                </span>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-muted-foreground">
            All links redirect to official company career pages. JobVault is not affiliated with these organizations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

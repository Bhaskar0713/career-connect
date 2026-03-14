import { Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5 text-lg font-bold">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-sm">
                <Briefcase className="h-4 w-4" />
              </div>
              <span className="font-display">JobVault</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Connecting talent with opportunity. Find your dream job or hire top candidates with ease.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold font-display">For Job Seekers</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/jobs" className="hover:text-foreground transition-colors">Browse Jobs</Link></li>
              <li><Link to="/dashboard/seeker" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><Link to="/profile/edit" className="hover:text-foreground transition-colors">Edit Profile</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold font-display">For Recruiters</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/dashboard/recruiter" className="hover:text-foreground transition-colors">Post a Job</Link></li>
              <li><Link to="/dashboard/recruiter" className="hover:text-foreground transition-colors">Manage Listings</Link></li>
              <li><Link to="/register" className="hover:text-foreground transition-colors">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold font-display">Company</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="#" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/50 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} JobVault. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

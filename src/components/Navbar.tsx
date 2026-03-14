import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Menu, X, User, LogIn, LogOut, ChevronRight, Moon, Sun, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function useTheme() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return { dark, toggle: () => setDark(d => !d) };
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, roles, signOut, loading } = useAuth();
  const theme = useTheme();
  const { t, language, setLanguage, languages } = useLanguage();

  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/jobs", label: t("nav.findJobs") },
    ...(user && roles.includes("seeker") ? [{ to: "/dashboard/seeker", label: t("nav.myDashboard") }] : []),
    ...(user && roles.includes("recruiter") ? [{ to: "/dashboard/recruiter", label: t("nav.recruiter") }] : []),
    ...(user && roles.includes("admin") ? [{ to: "/dashboard/admin", label: t("nav.admin") }] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-card/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-md">
            <Briefcase className="h-4.5 w-4.5" />
          </div>
          <span className="font-display">JobVault</span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                location.pathname === l.to
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
              {location.pathname === l.to && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-x-1 -bottom-[calc(0.5rem+1px)] h-0.5 rounded-full gradient-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="Switch language">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={language === lang.code ? "bg-primary/10 text-primary font-medium" : ""}
                >
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={theme.toggle} aria-label="Toggle theme">
            {theme.dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          {!loading && (user ? (
            <>
              <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
                <Link to="/profile/edit">
                  <User className="mr-1.5 h-4 w-4" />{t("nav.profile")}
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="mr-1.5 h-4 w-4" />{t("nav.signOut")}
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login"><LogIn className="mr-1.5 h-4 w-4" />{t("nav.login")}</Link>
              </Button>
              <Button size="sm" className="gradient-primary shadow-md hover:shadow-lg transition-shadow" asChild>
                <Link to="/register"><ChevronRight className="mr-1 h-4 w-4" />{t("nav.getStarted")}</Link>
              </Button>
            </>
          ))}
        </div>

        <button className="rounded-lg p-2 hover:bg-muted md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border/50 md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    location.pathname === l.to ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex gap-2 border-t border-border/50 pt-3">
                {user ? (
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => { signOut(); setOpen(false); }}>
                    {t("nav.signOut")}
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <Link to="/login" onClick={() => setOpen(false)}>{t("nav.login")}</Link>
                    </Button>
                    <Button size="sm" asChild className="flex-1 gradient-primary">
                      <Link to="/register" onClick={() => setOpen(false)}>{t("nav.getStarted")}</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

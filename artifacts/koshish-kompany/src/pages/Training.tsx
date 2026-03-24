import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, GraduationCap, Clock, Award, Star } from "lucide-react";

export default function Training() {
  return (
    <div className="w-full bg-white pb-24">
      {/* Hero */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           {/* corporate training workshop setting */}
           <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
            alt="Training session" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 text-primary mb-8 backdrop-blur-md border border-primary/30">
            <GraduationCap size={40} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Premium Training Programs</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Job-oriented training modules meticulously designed for MBA, BBA, and B.Com students to guarantee placement success.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="accent" className="h-14 px-10 text-lg">
              Enroll Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Module 1 */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 shadow-inner">
              <span className="font-display font-bold text-2xl">01</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Core Corporate Competency</h2>
              <p className="text-lg text-slate-600 mb-6">
                Tailored specifically for commerce and management graduates. This module bridges the theoretical knowledge from university with practical corporate application.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Advanced Business Communication",
                  "Corporate Etiquette & Ethics",
                  "Problem Solving Frameworks",
                  "Business Email Writing",
                  "Time Management Skills",
                  "Team Collaboration"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200"></div>

          {/* Module 2 */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 shadow-inner">
              <span className="font-display font-bold text-2xl">02</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Placement Preparation Suite</h2>
              <p className="text-lg text-slate-600 mb-6">
                Your resume is your first impression. We overhaul your professional profile and conduct rigorous mock sessions to ensure you clear every interview round.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "ATS-Friendly Resume Building",
                  "LinkedIn Profile Optimization",
                  "Technical Mock Interviews",
                  "HR Round Preparation",
                  "Group Discussion Tactics",
                  "Aptitude Test Strategies"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200"></div>

          {/* Module 3 */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 shadow-inner">
              <span className="font-display font-bold text-2xl">03</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Specialized Tech & Tools</h2>
              <p className="text-lg text-slate-600 mb-6">
                Master the software that runs modern businesses. Move beyond basic knowledge to advanced application.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Advanced MS Excel (VLOOKUP, Macros, Pivot)",
                  "Data Visualization Basics",
                  "CRM Navigation (Salesforce/Hubspot)",
                  "Tally & Accounting Basics (for B.Com)",
                  "Presentation Design (PowerPoint/Canva)",
                  "Project Management Tools (Jira/Asana)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / CTA Note */}
      <section className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-slate-900 rounded-3xl p-10 md:p-14 text-center text-white shadow-2xl relative overflow-hidden">
          <Star className="absolute top-10 left-10 w-24 h-24 text-white/5 rotate-12" />
          <Award className="absolute bottom-10 right-10 w-32 h-32 text-white/5 -rotate-12" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Internship & Placement Assistance Included</h3>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Our training doesn't end in the classroom. We actively assist our top candidates in securing internships and full-time roles through our corporate network.
            </p>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 inline-block border border-white/20">
              <p className="text-lg font-semibold flex items-center justify-center gap-3">
                <Clock className="text-accent" /> 
                Contact us for customized batch schedules and program pricing.
              </p>
            </div>
            
            <div>
              <Link href="/contact">
                <Button size="lg" variant="accent" className="h-14 px-10 text-lg shadow-xl shadow-accent/30">
                  Request Program Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

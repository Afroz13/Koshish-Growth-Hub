import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Target, Lightbulb, Heart, Shield, Award, Users, FileText } from "lucide-react";

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {/* subtle abstract architecture texture */}
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">About The Koshish Kompany</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Dedicated to bridging education, career development, and finance. Founded by professionals, we help students and businesses thrive.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative p-4">
                <img 
                  src={`${import.meta.env.BASE_URL}logo-illustration.jpg`} 
                  alt="The Koshish Kompany Illustration" 
                  className="rounded-3xl shadow-2xl w-full h-auto object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Our Story & Mission</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                The Koshish Kompany was born out of a simple yet powerful observation: there is a significant gap between what traditional education provides and what the modern corporate world demands. 
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We set out to create a consultancy that doesn't just offer advice, but delivers actionable, results-oriented training and compliance solutions. From helping a B.Com graduate land their first role to guiding a startup through complex GST registrations, our mission is to empower every learner and entrepreneur with the tools for success in the digital economy.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-xl">
                <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <Target className="text-primary" /> Our Vision
                </h4>
                <p className="text-slate-700 italic">
                  "To be the most trusted partner for career transformation and business compliance in India, empowering individuals to achieve their highest potential."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-16">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Integrity", text: "We operate with absolute transparency in all our consulting and financial services." },
              { icon: Lightbulb, title: "Innovation", text: "We constantly update our training methodologies to match the latest industry trends." },
              { icon: Heart, title: "Impact", text: "We measure our success by the tangible positive changes in our clients' careers and businesses." }
            ].map((val, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                  <val.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{val.title}</h3>
                <p className="text-slate-600">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="bg-primary rounded-3xl p-10 md:p-16 text-white shadow-2xl shadow-primary/20 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Our Expertise</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-accent shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-1">10+ Years in Education Technology</h4>
                    <p className="text-primary-foreground/80">Deep understanding of digital learning systems and curriculum modernizations.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <FileText className="w-8 h-8 text-accent shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-1">Certified Tax Practitioners</h4>
                    <p className="text-primary-foreground/80">Expert handling of ITR and GST compliances ensuring absolute accuracy.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Users className="w-8 h-8 text-accent shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-1">Strong Institutional Partnerships</h4>
                    <p className="text-primary-foreground/80">Connected with top recruiters and educational institutions for better placement assistance.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="md:w-1/3 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full border-4 border-white/20 flex flex-col items-center justify-center mb-6 bg-white/10 backdrop-blur">
                <span className="text-4xl font-bold text-accent">100%</span>
                <span className="text-sm font-medium">Commitment</span>
              </div>
              <Link href="/services">
                <Button variant="accent" size="lg" className="w-full">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

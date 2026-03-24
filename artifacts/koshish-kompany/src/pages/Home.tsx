import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, Briefcase, TrendingUp, FileText, 
  Calculator, Building2, CheckCircle2, ArrowRight, MessageCircle
} from "lucide-react";

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20">
        <div className="absolute inset-0 z-0">
          {/* landing page hero professional consulting team in modern office */}
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
            alt="Corporate consulting background" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-primary/40" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-sm font-semibold tracking-wide">The Koshish Kompany</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-white leading-tight mb-6">
              Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent">Education</span> & <br />Careers in the Digital Age.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Premier consulting bridging the gap between education, career development, and financial compliance. Expert solutions for students, professionals, and growing businesses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/916204077451" target="_blank" rel="noreferrer">
                <Button size="lg" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white border-none shadow-lg shadow-[#25D366]/20">
                  Join WhatsApp Group
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white/30 hover:bg-white hover:text-slate-900 bg-transparent backdrop-blur-sm">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-wider uppercase mb-3">Our Expertise</h2>
            <h3 className="text-4xl font-display font-bold text-slate-900 mb-6">Comprehensive Consulting Solutions</h3>
            <p className="text-slate-600 text-lg">We provide specialized services across educational technology, professional training, and corporate financial compliance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Edutech Consulting", icon: GraduationCap, desc: "LMS implementation, curriculum design, and digital transformation for educational institutions." },
              { title: "Job Training", icon: Briefcase, desc: "Industry-aligned training programs specifically tailored for MBA, BBA, and B.Com graduates." },
              { title: "Career Development", icon: TrendingUp, desc: "Resume building, interview preparation, and placement assistance to accelerate your career." },
              { title: "ITR Filing", icon: FileText, desc: "Accurate and timely Income Tax Return filing for salaried individuals and freelancers." },
              { title: "GST Services", icon: Calculator, desc: "End-to-end GST registration, regular returns, and compliance management for businesses." },
              { title: "Business Consulting", icon: Building2, desc: "Strategic guidance, financial planning, and operational support for startups and SMEs." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <service.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 mb-6 line-clamp-3">{service.desc}</p>
                <Link href="/services" className="text-primary font-semibold inline-flex items-center group/link">
                  Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {/* corporate consulting team reviewing documents */}
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Team collaboration" 
                  className="w-full h-auto aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white">10+</div>
                    <div>
                      <h5 className="font-bold text-slate-900">Years Experience</h5>
                      <p className="text-sm text-slate-600">In Edutech & Finance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3">Why Choose Us</h2>
              <h3 className="text-4xl font-display font-bold text-slate-900 mb-6">Integrated Solutions for Your Success</h3>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We don't just provide isolated services; we offer a holistic approach to your personal and professional growth. Our unique blend of educational insight and financial acumen sets us apart.
              </p>
              
              <div className="space-y-4">
                {[
                  "Industry-focused programs designed by experts",
                  "Integrated education and financial compliance solutions",
                  "Affordable pricing with high-value outcomes",
                  "Experienced consultants with real-world knowledge",
                  "Hands-on, personalized support for every client"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-slate-700 font-medium text-lg">{item}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <Link href="/about">
                  <Button size="lg">More About Our Story</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Founder Spotlight */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="md:w-5/12">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-accent rounded-3xl opacity-50 blur-xl"></div>
                <img 
                  src={`${import.meta.env.BASE_URL}founder.jpg`} 
                  alt="Afroz - Founder" 
                  className="relative w-full max-w-md mx-auto rounded-3xl border-4 border-slate-800 shadow-2xl object-cover aspect-[3/4]"
                />
              </div>
            </div>
            <div className="md:w-7/12">
              <h2 className="text-accent font-semibold tracking-wider uppercase mb-3">Founder Spotlight</h2>
              <h3 className="lg:text-5xl font-display font-bold mb-4 text-[46px] text-left text-[#b4ff61] bg-[#f0bdbd00] opacity-[1]">Gaurav Goswami</h3>
              <p className="text-xl text-slate-300 font-medium mb-8">Founder & Lead Consultant</p>
              
              <div className="prose prose-lg prose-invert text-slate-300 mb-8">
                <p>
                  "At The Koshish Kompany, we believe that the right blend of education and financial literacy is the key to unlocking true potential. My vision is to create an ecosystem where students are job-ready and businesses are fully compliant."
                </p>
                <p>
                  With extensive expertise in both Edutech and financial services, I founded this company to bridge the gap between academic learning and corporate reality. We're here to guide your journey from the classroom to the boardroom.
                </p>
              </div>
              
              <a href="https://wa.me/916204077451" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-white font-semibold group">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/50">
                  <MessageCircle size={24} />
                </div>
                Connect Directly
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 bg-primary text-center px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Ready to Transform Your Future?</h2>
          <p className="text-xl text-primary-foreground/80 mb-10">Whether you need career training or business compliance services, our team is ready to assist you.</p>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="bg-white text-primary border-none hover:bg-slate-100 h-14 px-10 text-lg rounded-full shadow-2xl">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

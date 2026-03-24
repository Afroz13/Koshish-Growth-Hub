import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  MonitorPlay, Briefcase, FileSignature, 
  PieChart, Laptop, TrendingUp, ArrowRight, MessageCircle
} from "lucide-react";

const servicesList = [
  {
    id: "edutech",
    title: "Edutech & Digital Learning",
    icon: MonitorPlay,
    color: "bg-blue-500",
    features: [
      "LMS (Learning Management System) Setup",
      "Digital Curriculum Design",
      "Educational Process Automation",
      "Faculty & Student Digital Workshops"
    ],
    desc: "Transform traditional education models into scalable, engaging digital experiences. We help institutions adopt and thrive in the edutech ecosystem."
  },
  {
    id: "career",
    title: "Career Training & Development",
    icon: Briefcase,
    color: "bg-indigo-500",
    features: [
      "Job-Oriented Training for MBA/BBA/B.Com",
      "Resume Building & Interview Prep",
      "Soft Skills & Corporate Communication",
      "Internship & Placement Assistance"
    ],
    desc: "Bridge the gap between academic knowledge and corporate expectations. We make students highly employable."
  },
  {
    id: "finance",
    title: "Financial Compliance",
    icon: FileSignature,
    color: "bg-emerald-500",
    features: [
      "ITR Filing (Salaried & Freelancers)",
      "Strategic Tax Planning",
      "GST Registration",
      "Monthly/Quarterly GST Returns"
    ],
    desc: "Remove the stress of tax season. Accurate, timely, and optimized financial compliance for individuals and businesses."
  },
  {
    id: "business",
    title: "Business Consulting",
    icon: PieChart,
    color: "bg-orange-500",
    features: [
      "Startup Setup & Consulting",
      "Financial Guidance & Planning",
      "Operational Documentation",
      "Process Optimization"
    ],
    desc: "Scale your business with solid foundations. From registering your startup to streamlining operations, we guide your growth."
  },
  {
    id: "digital",
    title: "Digital Tools Training",
    icon: Laptop,
    color: "bg-purple-500",
    features: [
      "Advanced Excel & Data Analytics",
      "CRM Software Training",
      "Corporate Productivity Tools",
      "Business Automation Setup"
    ],
    desc: "Master the software that runs the modern corporate world. Hands-on training on tools that boost daily productivity."
  }
];

export default function Services() {
  return (
    <div className="w-full pb-24 bg-slate-50">
      {/* Hero */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/services-bg.png" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Services</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Comprehensive consulting across education, career growth, and corporate financial compliance.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {servicesList.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100 flex flex-col h-full"
            >
              <div className="flex items-center gap-6 mb-6">
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center text-white shadow-lg`}>
                  <service.icon size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">{service.title}</h2>
              </div>
              
              <p className="text-slate-600 mb-8 text-lg">{service.desc}</p>
              
              <div className="bg-slate-50 rounded-2xl p-6 mb-8 flex-grow">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="text-primary w-5 h-5" />
                  Key Offerings:
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0"></div>
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-4">
                <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                  <Button className="w-full sm:w-auto">
                    Contact for Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href={`https://wa.me/916204077451?text=Hi, I want to know more about ${service.title}`} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="w-full sm:w-auto text-[#25D366] border-[#25D366] hover:bg-[#25D366] hover:text-white">
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

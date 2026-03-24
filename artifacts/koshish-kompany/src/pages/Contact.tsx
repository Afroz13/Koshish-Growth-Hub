import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Schema based on OpenAPI definitions
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [location] = useLocation();
  const { toast } = useToast();
  const mutation = useSubmitContact();
  const [isSuccess, setIsSuccess] = useState(false);

  // Extract service from URL if present
  const searchParams = new URLSearchParams(window.location.search);
  const defaultService = searchParams.get("service") || "";

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService,
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(
      { data },
      {
        onSuccess: () => {
          setIsSuccess(true);
          toast({
            title: "Message Sent Successfully!",
            description: "We'll get back to you within 24 hours.",
          });
          form.reset();
          // Hide success message after 5 seconds
          setTimeout(() => setIsSuccess(false), 5000);
        },
        onError: (error) => {
          toast({
            title: "Failed to send message",
            description: error.message || "An unexpected error occurred.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/contact-bg.png" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-slate-900/75" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Have a question about our services, training programs, or need expert consulting? We're here to help. Reach out to us today.
          </p>
        </div>
      </section>

      <div className="py-16">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Info (Left) */}
          <div className="lg:col-span-2 bg-primary p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-bold mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Virtual Offices</h4>
                    <p className="text-primary-foreground/80">Mumbai, Maharashtra<br />Bangalore, Karnataka<br />India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Phone</h4>
                    <a href="tel:+916204077451" className="text-primary-foreground/80 hover:text-white transition-colors text-lg">
                      +91 6204077451
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Email</h4>
                    <a href="mailto:info@thekoshishkompany.com" className="text-primary-foreground/80 hover:text-white transition-colors text-lg">
                      info@thekoshishkompany.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-16 pt-8 border-t border-white/20">
              <p className="font-semibold mb-4 text-lg">Fastest way to reach us:</p>
              <a 
                href="https://wa.me/916204077451" 
                target="_blank" 
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
              >
                <MessageCircle size={24} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form (Right) */}
          <div className="lg:col-span-3 p-10 lg:p-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h3>
            
            {isSuccess ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Message Sent!</h4>
                <p className="text-slate-600">Thank you for reaching out. A consultant will contact you shortly.</p>
                <Button variant="outline" onClick={() => setIsSuccess(false)} className="mt-4">
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Full Name *</label>
                    <input
                      {...form.register("name")}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.name && (
                      <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Email Address *</label>
                    <input
                      {...form.register("email")}
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="john@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                    <input
                      {...form.register("phone")}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Service of Interest</label>
                    <select
                      {...form.register("service")}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    >
                      <option value="">Select a service...</option>
                      <option value="Edutech Consulting">Edutech Consulting</option>
                      <option value="Job Training">Job Training</option>
                      <option value="Career Development">Career Development</option>
                      <option value="ITR Filing">ITR Filing</option>
                      <option value="GST Services">GST Services</option>
                      <option value="Business Consulting">Business Consulting</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message *</label>
                  <textarea
                    {...form.register("message")}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                  {form.formState.errors.message && (
                    <p className="text-red-500 text-sm">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 text-lg"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Sending..." : (
                    <>
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 bg-white rounded-3xl p-4 shadow-xl border border-slate-100 h-[400px] flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-slate-100/50"></div>
          {/* abstract map background */}
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
            alt="Map" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="relative z-10 text-center bg-white/90 backdrop-blur p-8 rounded-2xl shadow-lg border border-slate-200 max-w-sm">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Virtual Operations</h3>
            <p className="text-slate-600">We operate virtually across Mumbai and Bangalore, serving clients PAN India.</p>
          </div>
        </div>

      </div>
      </div>
    </div>
  );
}

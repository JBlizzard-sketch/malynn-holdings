import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", acres: "50", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from("site_visit_bookings").insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        preferred_date: form.date || null,
        acres: form.acres,
        message: form.message || null,
      });

      if (error) throw error;

      // Fire email notification (best-effort, non-blocking)
      supabase.functions.invoke("send-booking-notification", {
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          preferred_date: form.date || null,
          acres: form.acres,
          message: form.message || null,
        },
      }).catch(console.error);

      toast({ title: "Booking Submitted!", description: "We'll contact you within 24 hours to confirm your site visit." });
      setForm({ name: "", email: "", phone: "", date: "", acres: "50", message: "" });
    } catch (err) {
      console.error("Booking error:", err);
      toast({ title: "Submission Failed", description: "Please try again or contact us directly.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionHeading tag="Get in Touch" title="Book a Site Visit" description="See the land, feel the potential. Join 25+ people who book visits every month." />

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Full Name *</label>
                    <Input placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Email *</label>
                    <Input type="email" placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Phone *</label>
                    <Input type="tel" placeholder="0712 345 678" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Preferred Visit Date</label>
                    <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Preferred Paddock Size</label>
                  <select
                    value={form.acres}
                    onChange={(e) => setForm({ ...form, acres: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="50">50 Acres — KSh 5,000/acre</option>
                    <option value="100">100 Acres — KSh 4,500/acre</option>
                    <option value="150">150 Acres — KSh 4,000/acre</option>
                    <option value="200">200 Acres — KSh 3,000/acre</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground font-display">Message</label>
                  <Textarea placeholder="Tell us about your farming interests, questions, or special requirements..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} />
                </div>
                <Button type="submit" size="lg" disabled={submitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-bold text-base gap-2">
                  <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Booking Request"}
                </Button>
                <p className="text-xs text-center text-muted-foreground">🔥 25+ bookings processed this month — Slots filling fast!</p>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-6">
              <div className="rounded-xl bg-earth-gradient p-8 text-primary-foreground">
                <h3 className="font-display text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <a href="tel:0717035459" className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                    <Phone className="h-5 w-5" /> <span>0717 035 459</span>
                  </a>
                  <a href="tel:0726457687" className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                    <Phone className="h-5 w-5" /> <span>0726 457 687</span>
                  </a>
                  <a href="mailto:holdings.limited00@gmail.com" className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                    <Mail className="h-5 w-5" /> <span className="break-all">holdings.limited00@gmail.com</span>
                  </a>
                  <div className="flex items-start gap-3 text-primary-foreground/90">
                    <MapPin className="h-5 w-5 mt-0.5 shrink-0" /> <span>Mutomo/Voo, Kitui East, Kenya</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                  <h3 className="font-display text-lg font-bold text-foreground">Visit Information</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Site visits available Mon–Sat, 7AM–5PM</li>
                  <li>• Free transport from Mutomo town</li>
                  <li>• Guided tour by our agronomist team</li>
                  <li>• Complimentary lunch on site</li>
                  <li>• Bring comfortable shoes & sunscreen</li>
                </ul>
              </div>

              <div className="rounded-xl bg-sage p-6 text-center">
                <p className="font-display text-lg font-bold text-foreground">"The best investment on earth is earth."</p>
                <p className="mt-2 text-sm text-muted-foreground">— Louis Glickman</p>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 rounded-2xl overflow-hidden border border-border shadow-sm"
          >
            <div className="bg-muted px-6 py-4 border-b border-border">
              <p className="font-display font-semibold text-foreground text-sm">📍 Mutomo / Voo, Kitui East, Kenya</p>
              <p className="text-xs text-muted-foreground mt-0.5">Malynn Holdings Land — Kitui East Agricultural Zone</p>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127396.57736432!2d38.15!3d-1.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182ee6f1c6e0f1d5%3A0x4b8c3f6c6e4e8f5a!2sMutomo%2C%20Kitui%20County%2C%20Kenya!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Malynn Holdings Location — Mutomo, Kitui East"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

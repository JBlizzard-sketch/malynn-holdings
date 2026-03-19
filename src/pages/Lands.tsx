import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Filter, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const allPaddocks = [
  { id: 1, acres: 50, pricePerAcre: 5000, term: "3-10 years", status: "Available", uses: ["Ranching", "Beekeeping"] },
  { id: 2, acres: 50, pricePerAcre: 5000, term: "3-10 years", status: "Available", uses: ["Sorghum", "Millet"] },
  { id: 3, acres: 100, pricePerAcre: 4500, term: "3-10 years", status: "Available", uses: ["Ranching", "Hay"] },
  { id: 4, acres: 100, pricePerAcre: 4500, term: "3-10 years", status: "Booked", uses: ["Beekeeping", "Agroforestry"] },
  { id: 5, acres: 150, pricePerAcre: 4000, term: "3-10 years", status: "Available", uses: ["Ranching", "Eco-Tourism"] },
  { id: 6, acres: 150, pricePerAcre: 4000, term: "5-10 years", status: "Available", uses: ["Hay", "Sorghum"] },
  { id: 7, acres: 200, pricePerAcre: 3000, term: "5-10 years", status: "Available", uses: ["Mixed Farming"] },
  { id: 8, acres: 200, pricePerAcre: 3000, term: "5-10 years", status: "Pending", uses: ["Agroforestry", "Carbon Credits"] },
];

const sizeFilters = ["All", "50", "100", "150", "200"];

const roiData: Record<string, Record<string, { revenue: number; cost: number }>> = {
  "50":  { Ranching: { revenue: 1200000, cost: 350000 }, Beekeeping: { revenue: 600000, cost: 150000 }, "Sorghum/Millet": { revenue: 2400000, cost: 600000 }, "Hay Farming": { revenue: 3000000, cost: 700000 } },
  "100": { Ranching: { revenue: 2700000, cost: 600000 }, Beekeeping: { revenue: 1200000, cost: 280000 }, "Sorghum/Millet": { revenue: 5000000, cost: 1100000 }, "Hay Farming": { revenue: 6500000, cost: 1300000 } },
  "150": { Ranching: { revenue: 4200000, cost: 900000 }, Beekeeping: { revenue: 1800000, cost: 400000 }, "Sorghum/Millet": { revenue: 7500000, cost: 1600000 }, "Hay Farming": { revenue: 9500000, cost: 1900000 } },
  "200": { Ranching: { revenue: 6000000, cost: 1200000 }, Beekeeping: { revenue: 2500000, cost: 520000 }, "Sorghum/Millet": { revenue: 10000000, cost: 2100000 }, "Hay Farming": { revenue: 13000000, cost: 2500000 } },
};

const faqs = [
  { q: "How long is the lease term?", a: "Leases at Malynn Holdings run for 3–10 years and are fully renewable at the end of each term. Most leaseholders renew and expand rather than exit, reflecting the sustained profitability of their operations." },
  { q: "Can I sublease or partner with someone?", a: "Yes. Subletting and partnership arrangements are permitted with prior written notice to Malynn Holdings. Many leaseholders co-invest with friends or family. We can also connect you with our network of farm management partners if you prefer an absentee model." },
  { q: "What crops are proven to work in Kitui East?", a: "Sorghum, pearl millet, finger millet, cowpeas, pigeon peas, sunflower, and Rhodes grass for hay are all scientifically validated for Kitui East's soil pH (6–7.5) and rainfall (400–800mm). Our agronomy team provides crop selection guidance based on your specific paddock." },
  { q: "Is there water / borehole access?", a: "Yes. Kitui East sits above the Athi-Sabaki aquifer system. Most of our paddocks have boreholes drilled at 40–100 metre depths providing year-round water. Solar-powered pumps and 5,000-litre storage tanks are available as add-on infrastructure. A borehole setup costs KSh 400,000–600,000." },
  { q: "How do I visit the site?", a: "Book your site visit through our Contact page. We arrange free transport from Mutomo town, a guided tour with our agronomist team, and complimentary lunch on site. Visits run Monday–Saturday, 7AM–5PM. We receive 25+ visitors monthly — book early to secure your slot." },
  { q: "What happens at the end of the lease?", a: "You have first right of renewal at the prevailing rate. Any permanent structures or improvements you've made can remain under negotiated terms. If you choose not to renew, Malynn Holdings buys back any planted crops, livestock infrastructure, or improvements at fair market value." },
];

const Lands = () => {
  const [filter, setFilter] = useState("All");
  const [roiAcres, setRoiAcres] = useState("100");
  const [roiActivity, setRoiActivity] = useState("Ranching");

  const filtered = filter === "All" ? allPaddocks : allPaddocks.filter((p) => p.acres === Number(filter));

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionHeading
            tag="Lands & Leases"
            title="Secure Your Paddock"
            description="1,200 acres divided into flexible paddocks with renewable 3-10 year leases. Immense ROI — 20+ interested parties every month."
          />

          {/* Filter */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground mr-2" />
            {sizeFilters.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`rounded-full px-5 py-2 font-display text-sm font-semibold transition-colors ${
                  filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-sage"
                }`}
              >
                {s === "All" ? "All Sizes" : `${s} Acres`}
              </button>
            ))}
          </div>

          {/* Price Cards */}
          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { acres: 50, price: "5,000", total: "250,000", highlight: false },
              { acres: 100, price: "4,500", total: "450,000", highlight: true },
              { acres: 150, price: "4,000", total: "600,000", highlight: false },
              { acres: 200, price: "3,000", total: "600,000", highlight: false },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl p-6 text-center border shadow-sm ${p.highlight ? "border-primary bg-sage" : "border-border bg-card"}`}
              >
                <h3 className="font-display text-xl font-bold text-foreground">{p.acres} Acres</h3>
                <p className="mt-3 text-4xl font-bold text-primary font-display">KSh {p.price}</p>
                <p className="text-sm text-muted-foreground">/acre per year</p>
                <div className="my-4 h-px bg-border" />
                <p className="text-sm text-foreground font-semibold">Total: KSh {p.total}/yr</p>
                <p className="text-xs text-muted-foreground mt-1">3–10 year renewable lease</p>
                <Link to="/contact">
                  <Button className="mt-5 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold" size="sm">
                    Inquire Now
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Table */}
          <div className="rounded-xl border border-border overflow-hidden bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">ID</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Acres</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Price/Acre</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Term</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Uses</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Status</th>
                    <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-mono">P-{String(p.id).padStart(3, "0")}</td>
                      <td className="px-4 py-3 font-semibold">{p.acres}</td>
                      <td className="px-4 py-3 text-primary font-semibold">KSh {p.pricePerAcre.toLocaleString()}</td>
                      <td className="px-4 py-3">{p.term}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {p.uses.map((u) => (
                            <span key={u} className="rounded-full bg-sage px-2 py-0.5 text-xs font-medium text-sage-dark">{u}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.status === "Available" ? "bg-primary/10 text-primary" :
                          p.status === "Booked" ? "bg-accent/10 text-accent" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link to="/contact">
                          <Button variant="outline" size="sm" className="text-xs font-display">Book</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ROI Calculator */}
          <div className="mt-16">
            <SectionHeading tag="ROI Calculator" title="Project Your Returns" description="Select a paddock size and activity to see conservative annual return estimates." />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm"
            >
              <div className="grid gap-6 sm:grid-cols-2 mb-8">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground font-display">Paddock Size</label>
                  <select
                    value={roiAcres}
                    onChange={(e) => setRoiAcres(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {["50", "100", "150", "200"].map((a) => (
                      <option key={a} value={a}>{a} Acres</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground font-display">Primary Activity</label>
                  <select
                    value={roiActivity}
                    onChange={(e) => setRoiActivity(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {["Ranching", "Beekeeping", "Sorghum/Millet", "Hay Farming"].map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              {(() => {
                const data = roiData[roiAcres][roiActivity];
                const leaseKey = roiAcres as keyof typeof roiData;
                const leaseCosts: Record<string, number> = { "50": 250000, "100": 450000, "150": 600000, "200": 600000 };
                const totalCost = data.cost + leaseCosts[leaseKey];
                const netProfit = data.revenue - totalCost;
                const roi = Math.round((netProfit / totalCost) * 100);
                const fmt = (n: number) => `KSh ${n.toLocaleString()}`;
                return (
                  <div className="grid gap-4 sm:grid-cols-4">
                    {[
                      { label: "Annual Revenue", value: fmt(data.revenue), color: "text-primary" },
                      { label: "Total Annual Cost", value: fmt(totalCost), color: "text-muted-foreground" },
                      { label: "Net Profit", value: fmt(netProfit), color: "text-primary" },
                      { label: "ROI", value: `${roi}%`, color: "text-accent" },
                    ].map((item, i) => (
                      <div key={i} className="rounded-xl bg-muted p-5 text-center">
                        <p className="text-xs text-muted-foreground font-display font-semibold uppercase tracking-wide mb-2">{item.label}</p>
                        <p className={`font-display text-2xl font-bold ${item.color}`}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                );
              })()}
              <p className="mt-4 text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                <Calculator className="h-3 w-3" /> Conservative estimates based on verified Kitui East yields. Actual results may vary.
              </p>
            </motion.div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <SectionHeading tag="FAQ" title="Common Questions" description="Everything you need to know before signing your lease." />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card overflow-hidden"
            >
              <Accordion type="single" collapsible className="divide-y divide-border">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border-none">
                    <AccordionTrigger className="px-6 py-4 font-display font-semibold text-foreground text-left hover:no-underline hover:text-primary transition-colors">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Lands;

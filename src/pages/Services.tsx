import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const packages = [
  {
    name: "Starter Ranch",
    acres: 50,
    price: "250,000",
    priceUnit: "/yr",
    features: ["50-acre paddock", "Fenced perimeter", "Water access point", "Basic road access", "Lease agreement (3-10 yrs)"],
    highlight: false,
  },
  {
    name: "Growth Package",
    acres: 100,
    price: "450,000",
    priceUnit: "/yr",
    features: ["100-acre paddock", "Fenced perimeter", "2 water access points", "Improved road access", "Beekeeping setup (10 hives)", "Agronomist consultation"],
    highlight: true,
  },
  {
    name: "Premium Estate",
    acres: 150,
    price: "600,000",
    priceUnit: "/yr",
    features: ["150-acre paddock", "Full fencing", "3 water access points", "All-weather road", "20 beehives installed", "Agroforestry seedlings", "Quarterly soil reports"],
    highlight: false,
  },
  {
    name: "Enterprise",
    acres: 200,
    price: "600,000",
    priceUnit: "/yr",
    features: ["200-acre paddock", "Premium fencing", "Borehole access", "Paved access road", "30 beehives + honey processing", "Full agroforestry plan", "Monthly expert visits", "Priority support"],
    highlight: false,
  },
];

const addons = [
  { name: "Borehole Drilling", price: "KSh 800,000", desc: "Complete borehole with solar pump" },
  { name: "Extra Beehives (10)", price: "KSh 50,000", desc: "Langstroth hives with colonies" },
  { name: "Fencing Upgrade", price: "KSh 120,000", desc: "Chain-link perimeter fencing" },
  { name: "Storage Shed", price: "KSh 200,000", desc: "20x10ft corrugated iron store" },
  { name: "Agronomist Visit", price: "KSh 15,000", desc: "On-site expert consultation" },
  { name: "Soil Testing", price: "KSh 8,000", desc: "Comprehensive lab analysis" },
];

const Services = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Services & Packages" title="Choose Your Package" description="All-inclusive paddock packages with add-ons to maximize your investment returns." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-20">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-xl p-6 border flex flex-col ${
                pkg.highlight
                  ? "border-primary bg-sage shadow-lg ring-2 ring-primary/20"
                  : "border-border bg-card shadow-sm"
              }`}
            >
              {pkg.highlight && (
                <span className="mb-3 self-start rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground font-display">Most Popular</span>
              )}
              <h3 className="font-display text-xl font-bold text-foreground">{pkg.name}</h3>
              <p className="text-sm text-muted-foreground">{pkg.acres} acres</p>
              <p className="mt-4 text-3xl font-bold text-primary font-display">KSh {pkg.price}<span className="text-sm text-muted-foreground font-normal">{pkg.priceUnit}</span></p>
              <ul className="mt-6 flex-1 space-y-2">
                {pkg.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button className={`mt-6 w-full font-display font-semibold ${
                  pkg.highlight ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}>
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <SectionHeading tag="Add-Ons" title="Boost Your Paddock" description="Enhance your leased land with premium add-on services." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addons.map((addon, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-lg border border-border bg-card p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage">
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">{addon.name}</h4>
                <p className="text-sm text-muted-foreground">{addon.desc}</p>
                <p className="mt-1 font-semibold text-primary font-display">{addon.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;

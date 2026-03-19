import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="font-display text-lg font-bold text-primary-foreground">M</span>
            </div>
            <p className="font-display text-lg font-bold">Malynn Holdings</p>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            1200 acres of prime land in Kitui East, Mutomo/Voo. Immense value for sustainable wealth through innovative land leasing.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["About", "Lands & Leases", "Activities", "Blog", "Contact"].map((link) => (
              <Link key={link} to={`/${link.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`} className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Activities</h4>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <span>Ranching</span><span>Beekeeping</span><span>Sorghum & Millet</span>
            <span>Hay Farming</span><span>Agroforestry</span><span>Eco-Tourism</span>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:0717035459" className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" /> 0717 035 459
            </a>
            <a href="tel:0726457687" className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" /> 0726 457 687
            </a>
            <a href="mailto:holdings.limited00@gmail.com" className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" /> holdings.limited00@gmail.com
            </a>
            <span className="flex items-center gap-2 opacity-80">
              <MapPin className="h-4 w-4 shrink-0" /> Mutomo/Voo, Kitui East, Kenya
            </span>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-secondary-foreground/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs opacity-60">© 2025 Malynn Holdings Limited. All rights reserved.</p>
        <p className="text-xs opacity-60 italic">"Sustainable Immense Value"</p>
      </div>
    </div>
  </footer>
);

export default Footer;

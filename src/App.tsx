/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  Database, 
  Globe, 
  Layers, 
  ArrowUpRight, 
  Menu, 
  X,
  Factory,
  Anchor,
  Zap,
  BarChart3,
  Search
} from 'lucide-react';
import { generateResponse } from './lib/gemini';

// --- Utility Components ---

const Badge = ({ children, variant = 'gold' }: { children: React.ReactNode; variant?: 'gold' | 'cobalt' | 'outline' }) => {
  const styles = {
    gold: "bg-gold text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
    cobalt: "bg-cobalt text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
    outline: "border border-zinc-700 text-zinc-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
  };
  return <span className={styles[variant]}>{children}</span>;
};

const SectionHeader = ({ title, subtitle, kicker }: { title: string; subtitle?: string; kicker: string }) => (
  <div className="mb-16">
    <div className="flex items-center gap-3 mb-4">
       <div className="h-[1px] w-12 bg-gold" />
       <span className="text-gold font-mono text-xs uppercase tracking-[0.2em]">{kicker}</span>
    </div>
    <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight max-w-4xl">
      {title}
    </h2>
    {subtitle && <p className="mt-6 text-zinc-400 text-lg max-w-2xl leading-relaxed">{subtitle}</p>}
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-onyx/90 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xl font-display font-black tracking-tighter text-white leading-none">GETGOLD</span>
            <span className="text-[10px] font-mono tracking-[0.4em] text-gold uppercase">Africa</span>
          </div>
          <div className="h-6 w-[1px] bg-zinc-800 mx-2 hidden sm:block" />
          <span className="text-[10px] items-center gap-1 font-bold text-zinc-500 hidden sm:flex tracking-widest uppercase">
            <ShieldCheck size={12} className="text-gold" /> Standards Certified
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {['Infrastructure', 'Exploration', 'Logistics', 'Compliance'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-gold transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <button className="text-xs font-bold uppercase tracking-widest text-white hover:text-gold transition-colors">Client Portal</button>
          <button className="bg-white text-black px-6 py-3 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all">Connect Logistics</button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-onyx border-b border-zinc-800 fixed inset-0 z-40 p-6 flex flex-col pt-32"
          >
            {['Infrastructure', 'Exploration', 'Logistics', 'Compliance'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-2xl font-display font-bold py-4 border-b border-zinc-900 text-white" onClick={() => setMobileMenuOpen(false)}>
                {item}
              </a>
            ))}
            <button className="mt-12 bg-white text-black w-full py-5 rounded font-bold uppercase tracking-widest">Connect Logistics</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Ticker = () => (
  <div className="bg-zinc-900 border-y border-zinc-800 py-3 overflow-hidden whitespace-nowrap">
    <div className="flex animate-[marquee_30s_linear_infinite] gap-12 items-center">
      {[
        { asset: "GOLD (XAU)", price: "$2,341.20", trend: "+0.42%" },
        { asset: "COBALT (Co)", price: "$28,500.00", trend: "-1.12%" },
        { asset: "TANTALUM (Ta)", price: "$165.40", trend: "+2.15%" },
        { asset: "LITHIUM (Li)", price: "$13,200.00", trend: "-0.85%" },
        { asset: "TIN (Sn)", price: "$32,100.00", trend: "+0.15%" }
      ].map((item, i) => (
        <div key={i} className="flex items-center gap-4 text-[10px] font-mono">
          <span className="text-zinc-500 uppercase tracking-widest">{item.asset}</span>
          <span className="text-white font-bold">{item.price}</span>
          <span className={item.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{item.trend}</span>
        </div>
      ))}
      {/* Duplicate for seamless loop */}
      {[
        { asset: "GOLD (XAU)", price: "$2,341.20", trend: "+0.42%" },
        { asset: "COBALT (Co)", price: "$28,500.00", trend: "-1.12%" },
        { asset: "TANTALUM (Ta)", price: "$165.40", trend: "+2.15%" },
        { asset: "LITHIUM (Li)", price: "$13,200.00", trend: "-0.85%" },
        { asset: "TIN (Sn)", price: "$32,100.00", trend: "+0.15%" }
      ].map((item, i) => (
        <div key={`dup-${i}`} className="flex items-center gap-4 text-[10px] font-mono">
          <span className="text-zinc-500 uppercase tracking-widest">{item.asset}</span>
          <span className="text-white font-bold">{item.price}</span>
          <span className={item.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{item.trend}</span>
        </div>
      ))}
    </div>
  </div>
);

const Hero = () => (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Imagery Pattern */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-onyx/60 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(184,134,11,0.1),transparent_50%)]" />
            
            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Masked Industrial Content */}
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute top-1/4 right-0 w-1/2 h-1/2 border border-gold/10 rounded-full animate-pulse blur-3xl" />
                <div className="text-[30rem] font-display font-black text-white/5 absolute -right-40 bottom-0 select-none">GOLD</div>
            </div>
        </div>

        <div className="container mx-auto px-6 relative z-30">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <div className="flex items-center gap-4 mb-8">
                    <Badge variant="gold">Institutional Tier</Badge>
                    <div className="h-[1px] w-12 bg-zinc-700" />
                    <span className="text-zinc-400 font-mono text-xs uppercase tracking-widest">DRC / Rwanda / Kenya</span>
                </div>
                
                <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black text-white leading-[0.88] mb-12 tracking-tighter">
                   INDUSTRIAL<br />
                   <span className="text-gold">EXCELLENCE.</span>
                </h1>

                <p className="text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
                   GETGOLD AFRICA is the premier gateway for mineral refinement and logistics within the African Corridor. 
                   We bridge the gap between exploration and global markets with uncompromising standards.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <button className="bg-gold hover:bg-gold-light text-black px-10 py-5 rounded font-black uppercase tracking-widest transition-all flex items-center gap-3">
                        Strategic Exploration <ArrowRight size={20} />
                    </button>
                    <button className="border border-white/20 hover:border-white text-white px-10 py-5 rounded font-black uppercase tracking-widest transition-all">
                        Infrastructure Audit
                    </button>
                </div>
            </motion.div>
        </div>

        <div className="absolute bottom-12 left-6 right-6 hidden lg:flex justify-between items-end z-30">
            <div className="flex gap-16">
                <div>
                   <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-2">Annual Refining Cap</div>
                   <div className="text-2xl font-display font-bold text-white">450.5 Metric Tons</div>
                </div>
                <div>
                   <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-2">Logistical Reach</div>
                   <div className="text-2xl font-display font-bold text-white">12,000+ KM Corridor</div>
                </div>
            </div>
            <div className="text-gold font-mono text-xs animate-bounce">
                SCROLL TO DISCOVER
            </div>
        </div>
    </section>
);

const Infrastructure = () => (
    <section id="infrastructure" className="py-32 bg-zinc-950">
        <div className="container mx-auto px-6">
            <SectionHeader 
                kicker="Foundations"
                title="Building the Hub of Digitalized Extraction."
                subtitle="From the Kinshasa Tech Hub to the Mombasa Port Facilities, we operate the most advanced logistical chain in Sub-Saharan Africa."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 group">
                    <div className="industrial-card h-[600px] relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent z-10" />
                         <div className="absolute top-8 left-8 z-20">
                            <Badge variant="cobalt">Strategic Asset</Badge>
                            <h3 className="text-3xl font-display font-bold mt-4">Kinshasa Tech Hub</h3>
                            <p className="text-zinc-400 mt-2">Central command for automated logistics and refinement monitoring.</p>
                         </div>
                         <div className="absolute bottom-8 left-8 right-8 z-20 flex justify-between items-end">
                             <div className="flex gap-12">
                                 <div>
                                    <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-1">Latency</div>
                                    <div className="text-xl font-bold">4.2ms</div>
                                 </div>
                                 <div>
                                    <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-1">Capacity</div>
                                    <div className="text-xl font-bold">128 PB / Month</div>
                                 </div>
                             </div>
                             <button className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all">
                                <ArrowUpRight className="text-gold" />
                             </button>
                         </div>
                         <div className="w-full h-full bg-zinc-900 relative overflow-hidden">
                             {/* Abstract tech pattern */}
                             <div className="absolute inset-0 opacity-20 animate-scan bg-gradient-to-b from-transparent via-gold to-transparent h-1 w-full" />
                             <div className="absolute inset-0 flex items-center justify-center">
                                <div className="grid grid-cols-10 gap-2 opacity-10">
                                    {Array.from({length: 100}).map((_, i) => (
                                        <div key={i} className="w-8 h-8 rounded-sm bg-zinc-700" />
                                    ))}
                                </div>
                             </div>
                         </div>
                    </div>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-8">
                    {[
                        { title: "African Logistics Corridor", icon: <Truck className="text-gold" />, desc: "Uninterrupted ground and air transport networks linking Congo to global ports." },
                        { title: "Aurex Global Labs", icon: <Zap className="text-gold" />, desc: "High-precision laboratory testing for mineral purity and ethical provenance." }
                    ].map((item, i) => (
                        <div key={i} className="industrial-card flex-1 p-10 flex flex-col justify-between group cursor-pointer hover:border-gold/30 transition-all">
                            <div className="w-12 h-12 bg-onyx rounded-xl flex items-center justify-center mb-6">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                                    {item.desc}
                                </p>
                                <button className="text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                                    View Protocol <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const AnalysisBench = () => {
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        try {
            const context = "You are the GetGold Africa Strategic Advisor. Answer queries about mineral logistics, East African infrastructure (Kinshasa Tech Hub, African Corridor), and mineral refinement standards. Keep the tone professional, authoritative, and industrial.";
            const res = await generateResponse(`${context}\n\nClient Query: ${prompt}`);
            setResponse(res);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Portal connectivity error.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="analyzer" className="py-24 bg-onyx border-y border-zinc-900">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <Badge variant="cobalt">Intelligence Systems</Badge>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mt-6 mb-8">
                            Aurex Intelligence <span className="text-gold">Advisor</span>.
                        </h2>
                        <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                            Leverage our proprietary dataset and Gemini-v2 logic to simulate logistics scenarios, predict mineral market shifts, and verify compliance protocols instantly.
                        </p>
                        
                        <div className="space-y-6">
                            {[
                                { title: "Supply Chain Simulation", desc: "Test route optimizations across the East African corridor." },
                                { title: "Purity Forecasting", desc: "Analyze geological data to estimate refined output yield." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6">
                                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                                        <p className="text-zinc-400 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="industrial-card p-1 border-white/5 bg-zinc-900/50">
                        <div className="bg-onyx p-8 rounded-lg border border-zinc-800">
                            <form onSubmit={handleAnalyze} className="mb-0">
                                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">Command Terminal // Secure Channel</span>
                                <div className="relative">
                                    <textarea 
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        placeholder="Enter logistics query or mineral asset ID..."
                                        className="w-full bg-onyx border border-zinc-800 rounded-lg p-6 text-white font-mono text-sm focus:outline-none focus:border-gold/50 min-h-[160px] transition-all resize-none"
                                    />
                                    <button 
                                        type="submit"
                                        disabled={isLoading}
                                        className="absolute bottom-4 right-4 bg-gold hover:bg-gold-light text-black px-6 py-2 rounded text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all disabled:opacity-50"
                                    >
                                        {isLoading ? "Processing..." : <>Execute <ArrowRight size={14} /></>}
                                    </button>
                                </div>
                            </form>

                            <AnimatePresence mode="wait">
                                {(response || isLoading || error) && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mt-8 pt-8 border-t border-zinc-900 overflow-hidden"
                                    >
                                        {error ? (
                                            <div className="text-red-500 text-xs font-mono p-4 bg-red-500/5 border border-red-500/20 rounded">
                                                {error}
                                            </div>
                                        ) : isLoading ? (
                                            <div className="flex flex-col gap-3">
                                                <div className="h-4 bg-zinc-900 rounded animate-pulse w-3/4" />
                                                <div className="h-4 bg-zinc-900 rounded animate-pulse w-full" />
                                                <div className="h-4 bg-zinc-900 rounded animate-pulse w-1/2" />
                                            </div>
                                        ) : (
                                            <div className="prose prose-invert prose-sm max-w-none font-mono text-zinc-400">
                                                {response}
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ComplianceGrid = () => (
    <section id="compliance" className="py-24">
        <div className="container mx-auto px-6">
            <SectionHeader 
                kicker="Standards"
                title="Transparency at Every Stage of Verification."
                subtitle="We adhere to the highest global ESG and OECD standards, ensuring that every milligram of mineral is ethically sourced and accounted for."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Conflict Free", value: "100%", detail: "All minerals undergo rigorous KYC/AML checks." },
                    { label: "Carbon Neutral", value: "2027", detail: "Targeting net-zero across all refinery operations." },
                    { label: "Regional Jobs", value: "15k+", detail: "Investing in local talent and tech education." },
                    { label: "Provenance", value: "Blockchain", detail: "Cryptographic verification from mine to vault." }
                ].map((stat, i) => (
                    <div key={i} className="industrial-card p-10 flex flex-col justify-between h-64 hover:bg-zinc-900 transition-colors">
                        <span className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em]">{stat.label}</span>
                        <div className="text-5xl font-display font-black text-white">{stat.value}</div>
                        <p className="text-zinc-500 text-xs leading-relaxed">{stat.detail}</p>
                    </div>
                ))}
            </div>

            <div className="mt-20 overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800">
                            {['Log ID', 'Asset Class', 'Origin Hub', 'Destination', 'Status', 'Standards'].map(h => (
                                <th key={h} className="text-left py-4 px-6 text-zinc-500 text-[10px] font-mono uppercase tracking-widest">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: "XAU-88219", asset: "Gold Dore", origin: "Goma Lab", dest: "Mombasa Hub", status: "In Transit", std: "OECD-3" },
                            { id: "COB-11405", asset: "Cobalt Hydro", origin: "Kolwezi P2", dest: "Kinshasa Central", status: "Verified", std: "ESG-A" },
                            { id: "TAN-30922", asset: "Tantalum", origin: "Rwanda Site A", dest: "Global Direct", status: "Refining", std: "RMAP" }
                        ].map((row, i) => (
                            <tr key={i} className="border-b border-zinc-900 group hover:bg-white/[0.02] transition-all">
                                <td className="py-6 px-6 font-mono text-zinc-400 text-xs">{row.id}</td>
                                <td className="py-6 px-6 font-bold text-white text-sm">{row.asset}</td>
                                <td className="py-6 px-6 text-zinc-400 text-sm">{row.origin}</td>
                                <td className="py-6 px-6 text-zinc-400 text-sm">{row.dest}</td>
                                <td className="py-6 px-6">
                                    <span className="bg-white/5 text-zinc-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{row.status}</span>
                                </td>
                                <td className="py-6 px-6">
                                    <div className="flex gap-2">
                                        <div className="w-4 h-4 bg-gold rounded-full" />
                                        <span className="text-white text-xs font-bold">{row.std}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-onyx pt-24 pb-12 border-t border-zinc-900">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                <div className="lg:col-span-4">
                    <div className="flex flex-col mb-8">
                        <span className="text-2xl font-display font-black tracking-tighter text-white leading-none">GETGOLD</span>
                        <span className="text-[10px] font-mono tracking-[0.4em] text-gold uppercase">Africa</span>
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-8 max-w-sm">
                        Aurex Global & GetGold Africa. 
                        Pioneering the next generation of mineral logistics across the East African corridor.
                    </p>
                    <div className="flex gap-6 grayscale opacity-50">
                        <div className="h-8 w-24 bg-zinc-800 rounded flex items-center justify-center text-[10px] font-bold text-zinc-500">ISO 9001</div>
                        <div className="h-8 w-24 bg-zinc-800 rounded flex items-center justify-center text-[10px] font-bold text-zinc-500">OECD-SECURE</div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Regional</h4>
                    <ul className="space-y-4 text-zinc-500 text-xs">
                        <li><a href="#" className="hover:text-gold transition-colors">DRC (Kinshasa)</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Rwanda (Kigali)</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Kenya (Mombasa)</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Uganda (Entebbe)</a></li>
                    </ul>
                </div>

                <div className="lg:col-span-2">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Resources</h4>
                    <ul className="space-y-4 text-zinc-500 text-xs">
                        <li><a href="#" className="hover:text-gold transition-colors">Exploration Data</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Compliance Portal</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Refinery Standards</a></li>
                        <li><a href="#" className="hover:text-gold transition-colors">Press & Media</a></li>
                    </ul>
                </div>

                <div className="lg:col-span-4">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Global Newsletter</h4>
                    <p className="text-zinc-500 text-xs mb-6">Receive strategic analysis on mineral markets and regional infrastructure.</p>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Logistics ID or Email" className="bg-zinc-900 italic border border-zinc-800 rounded-lg px-4 py-3 text-xs w-full focus:outline-none focus:border-gold" />
                        <button className="bg-white text-black rounded px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gold transition-colors">Secure</button>
                    </div>
                </div>
            </div>

            <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono text-zinc-600">
                <div>© 2026 GETGOLD AFRICA LTD. // AUREX GLOBAL INFRASTRUCTURE GROUP.</div>
                <div className="flex gap-12">
                   <a href="#" className="hover:text-white transition-colors">ETHICS CHARTER</a>
                   <a href="#" className="hover:text-white transition-colors">SECURITY PROTOCOL</a>
                   <a href="#" className="hover:text-white transition-colors">LEGAL DISCLOSURE</a>
                </div>
            </div>
        </div>
    </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-onyx text-white selection:bg-gold/30 selection:text-gold">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Infrastructure />
        <AnalysisBench />
        <ComplianceGrid />
      </main>
      <Footer />
    </div>
  );
}



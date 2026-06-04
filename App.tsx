import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code, Bot, Briefcase, Globe, PenTool, ArrowRight, Zap, Target, ExternalLink, Sparkles } from "lucide-react";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tight cursor-pointer flex items-center gap-2" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <span className="text-primary font-mono">&lt;/&gt;</span> A/M Labs
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <button onClick={() => scrollTo('about')} className="hover:text-foreground transition-colors">About</button>
          <button onClick={() => scrollTo('services')} className="hover:text-foreground transition-colors">Services</button>
          <button onClick={() => scrollTo('portfolio')} className="hover:text-foreground transition-colors">Portfolio</button>
          <button onClick={() => scrollTo('why-us')} className="hover:text-foreground transition-colors">Why Us</button>
          <button onClick={() => scrollTo('contact')} className="text-primary hover:text-primary/80 transition-colors">Contact</button>
        </div>
      </div>
    </nav>
  );
}

const CONCEPT_PROJECTS = [
  {
    icon: Bot,
    label: "AI Automation",
    title: "AI-Powered Customer Assistant",
    description:
      "A conversational AI assistant built to handle the full frontline of customer support — resolving FAQs, routing complex tickets, and collecting structured lead data, all without human intervention. Designed to deflect up to 80% of inbound queries, reduce response time to under 3 seconds, and hand off seamlessly to a human agent when needed.",
    highlights: ["80% query deflection", "Sub-3s response time", "CRM integration ready"],
    accentColor: "from-violet-500/15 to-purple-500/5",
    badgeColor: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    iconColor: "text-violet-400",
  },
  {
    icon: Code,
    label: "Web Development",
    title: "Modern Corporate Portfolio",
    description:
      "A precision-crafted company website engineered for first impressions and long-term performance. Pixel-perfect responsive layouts, sub-second load times, smooth scroll animations, and a structure designed to convert visitors into leads. Built with modern frameworks and SEO best practices baked in from day one.",
    highlights: ["100 Lighthouse score target", "SEO-optimized structure", "Conversion-focused UX"],
    accentColor: "from-blue-500/15 to-cyan-500/5",
    badgeColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Briefcase,
    label: "Business Solutions",
    title: "Automated Business Reporting Dashboard",
    description:
      "A smart reporting tool that ingests raw PDFs, financial data, and meeting notes — then automatically surfaces key insights, generates structured executive summaries, and outputs polished presentation outlines ready for stakeholders. Turns hours of manual analysis into a repeatable, one-click workflow.",
    highlights: ["PDF ingestion & parsing", "Auto-generated summaries", "Presentation-ready output"],
    accentColor: "from-amber-500/15 to-orange-500/5",
    badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    iconColor: "text-amber-400",
  },
];

function PortfolioSection() {
  return (
    <section id="portfolio" className="py-32 relative border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Concept Projects</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Featured Solutions</h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of what A/M Labs can build for you — from intelligent automation to high-performance web experiences and smart business tooling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CONCEPT_PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative flex flex-col p-8 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 overflow-hidden"
              data-testid={`portfolio-card-${i}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none`} />

              <div className="relative flex items-start justify-between mb-6">
                <div className={`p-3 rounded-xl border ${project.badgeColor}`}>
                  <project.icon className={`w-6 h-6 ${project.iconColor}`} />
                </div>
                <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full border ${project.badgeColor}`}>
                  {project.label}
                </span>
              </div>

              <h4 className="relative text-xl font-bold mb-4 leading-snug">{project.title}</h4>
              <p className="relative text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{project.description}</p>

              <div className="relative flex flex-col gap-2">
                {project.highlights.map(h => (
                  <div key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className={`w-1.5 h-1.5 rounded-full ${project.iconColor} bg-current shrink-0`} />
                    {h}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 0.5], [0, 150]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        
        <motion.div 
          style={{ y: yHero, opacity: opacityHero }}
          className="max-w-4xl mx-auto px-6 text-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>Digital Innovation Agency</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Turning Ideas Into <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Digital Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 font-light">
              Build. Automate. Grow.
            </p>
            <button 
              onClick={scrollToContact}
              data-testid="button-get-in-touch"
              className="group relative inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative">Get in Touch</span>
              <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>

        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h2 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">About Us</h2>
            <p className="text-3xl md:text-4xl font-medium leading-relaxed text-foreground">
              A/M Labs combines <span className="text-primary">technology, creativity, and innovation</span> to improve productivity and strengthen clients' online presence. We build precision-engineered digital products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-muted/20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-bold">What We Do</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Code,
                title: "Website Development",
                desc: "Business/company sites, portfolios, landing pages, UI/UX focused."
              },
              {
                icon: Bot,
                title: "AI Automation & Chatbots",
                desc: "Customer support bots, business assistants, workflow automation."
              },
              {
                icon: Briefcase,
                title: "Business Solutions",
                desc: "Professional presentations, technical reports, CV creation, documentation."
              },
              {
                icon: Globe,
                title: "Translation Services",
                desc: "Accurate Arabic, English, and Kurdish translation."
              },
              {
                icon: PenTool,
                title: "Creative Services",
                desc: "Video editing, social media content, promotional videos."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors relative overflow-hidden"
                data-testid={`service-card-${i}`}
              >
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <service.icon className="w-10 h-10 text-primary mb-6" />
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-muted-foreground">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Why Choose Us */}
      <section id="why-us" className="py-32 bg-muted/20 relative border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">The Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8">Why Choose Us</h3>
              <p className="text-xl text-muted-foreground mb-8">
                We don't just write code — we architect solutions. Our approach ensures every product is resilient, scalable, and beautifully crafted.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "High attention to detail",
                "Fast communication",
                "Professional project management",
                "Modern technologies"
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col gap-4 p-6 rounded-xl bg-card border border-border"
                  data-testid={`why-us-card-${i}`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-semibold">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-primary/5 relative border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-12">Ready to Transform Your Idea?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://wa.me/962795247571?text=Hello%20A/M%20Labs,%20I%20am%20interested%20in%20your%20services.%20%0A%0AName:%20%0ARequired%20Service:%20%0AProject%20Details:%20"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#20bd5a] transition-colors"
              >
                Chat on WhatsApp
              </a>
              <a 
                href="mailto:a.m.labs354@gmail.com?subject=Project%20Inquiry%20-%20A/M%20Labs"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-email"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 text-center text-muted-foreground border-t border-border">
        <p>© {new Date().getFullYear()} A/M Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

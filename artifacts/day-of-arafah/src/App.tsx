import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, useScroll, useTransform } from "framer-motion";

// @ts-ignore - Assets will be available after generation
import heroImg from "@assets/hero.png";
// @ts-ignore
import jabalImg from "@assets/jabal.png";
// @ts-ignore
import aerialImg from "@assets/aerial.png";
// @ts-ignore
import duaImg from "@assets/dua.png";

const queryClient = new QueryClient();

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

function DayOfArafah() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={heroImg} 
            alt="The plain of Arafat at sunrise" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 container mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-primary-foreground/80 tracking-[0.2em] text-sm md:text-base uppercase mb-6 block">
              The 9th of Dhul Hijjah
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight leading-tight">
              The Day of <span className="text-primary/90">Arafah</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
              "There is no day on which Allah frees more people from the Fire than the Day of Arafah."
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-xs uppercase tracking-widest">Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 md:py-32 container mx-auto px-6 max-w-4xl">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-serif text-center mb-12 text-primary">What is Arafah?</h2>
        </FadeIn>
        
        <div className="prose prose-lg md:prose-xl dark:prose-invert mx-auto font-serif leading-relaxed text-foreground/80">
          <FadeIn delay={0.1}>
            <p className="first-letter:text-7xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
              Located approximately 20 kilometers east of Makkah lies a vast, expansive plain known as Arafat. For most of the year, it is a quiet expanse of desert. But on the 9th day of Dhul Hijjah, it transforms into the beating heart of the Islamic world.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>
              Here, millions of pilgrims gather for the central ritual of Hajj, known as <em>Wuquf</em> (the standing). From the time the sun passes its zenith until it sets, pilgrims stand in profound devotion, raising their hands in supplication, weeping, and seeking forgiveness. The Prophet Muhammad ﷺ said, "Hajj is Arafah" (Abu Dawud), underscoring that without this day, the pilgrimage is incomplete.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Jabal al-Rahmah Image Break */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <motion.div 
          className="absolute inset-0"
          initial={{ filter: "brightness(0.5)" }}
          whileInView={{ filter: "brightness(1)" }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          <img 
            src={jabalImg} 
            alt="Jabal al-Rahmah - The Mountain of Mercy" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <FadeIn>
            <h3 className="text-3xl md:text-5xl font-serif text-white mb-4">Jabal al-Rahmah</h3>
            <p className="text-white/80 text-lg md:text-xl max-w-xl">
              The Mount of Mercy, where the Prophet ﷺ stood to deliver his final sermon.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* The Farewell Sermon */}
      <section className="py-24 md:py-32 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <FadeIn>
              <div className="w-12 h-1 bg-primary mb-8" />
              <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">The Farewell Sermon</h2>
              <p className="text-secondary-foreground/70 text-lg mb-8 font-serif italic">
                Delivered to over 100,000 companions.
              </p>
            </FadeIn>
          </div>
          <div className="md:col-span-7">
            <FadeIn delay={0.2}>
              <blockquote className="border-l-2 border-primary/50 pl-6 space-y-6 text-lg md:text-xl text-secondary-foreground/90 font-light">
                <p>
                  It was on this very plain, during his only Hajj, that the Prophet Muhammad ﷺ delivered his historic Farewell Sermon (Khutbat al-Wida). 
                </p>
                <p>
                  He established the sanctity of life and property, abolished the remnants of pre-Islamic ignorance, and declared the equality of all humanity: <em>"An Arab has no superiority over a non-Arab, nor a non-Arab over an Arab... except by piety and good action."</em>
                </p>
                <div className="mt-8 p-6 bg-background/5 rounded-lg border border-white/10">
                  <p className="text-primary font-serif mb-2 text-xl">
                    "This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion."
                  </p>
                  <footer className="text-sm text-secondary-foreground/60">— Quran 5:3</footer>
                </div>
              </blockquote>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The Significance / Dual Paths */}
      <section className="py-24 md:py-32 container mx-auto px-6 max-w-6xl">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-serif text-center mb-20 text-foreground">A Day of Two Paths</h2>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-8 shadow-2xl">
                <img src={aerialImg} alt="Pilgrims at Arafah" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
              </div>
              <h3 className="text-2xl font-serif text-primary">For the Pilgrims</h3>
              <p className="text-foreground/80 leading-relaxed font-serif text-lg">
                After arriving from Mina, pilgrims spend the day in a state of deep reflection. They engage in the <em>Wuquf</em>, standing in the sun, presenting their most desperate needs and sincere repentance to their Creator. It is a dress rehearsal for the Day of Judgment—millions gathered in identical white garments, equal before God.
              </p>
            </FadeIn>
          </div>
          
          <div className="space-y-8 md:mt-24">
            <FadeIn delay={0.2}>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-8 shadow-2xl">
                <img src={duaImg} alt="Hands raised in prayer" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
              </div>
              <h3 className="text-2xl font-serif text-primary">For the Rest of the World</h3>
              <p className="text-foreground/80 leading-relaxed font-serif text-lg">
                For those not performing Hajj, the day is equally momentous. It is highly recommended to fast. The Prophet ﷺ was asked about fasting on the Day of Arafah and he replied, <em>"It expiates the sins of the past year and the coming year"</em> (Muslim). Muslims worldwide spend the day in fasting, dhikr (remembrance), and charity, joining the pilgrims in spirit.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Facts & Figures Grid */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-serif text-center mb-16">The Scale of Arafah</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { stat: "100,000+", label: "Companions present at the Farewell Sermon" },
              { stat: "9th", label: "Day of Dhul Hijjah in the Islamic Calendar" },
              { stat: "20km", label: "Distance from the holy city of Makkah" },
              { stat: "2 Years", label: "Of sins forgiven by fasting on this day" },
            ].map((item, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="text-center space-y-4">
                  <div className="text-4xl md:text-5xl font-serif text-primary">{item.stat}</div>
                  <div className="text-sm md:text-base text-foreground/70 tracking-wide uppercase">{item.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Reflection */}
      <section className="py-32 container mx-auto px-6 max-w-3xl text-center">
        <FadeIn>
          <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-primary/10 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">A Moment of Reflection</h2>
          <p className="text-xl md:text-2xl text-foreground/80 font-serif leading-relaxed mb-12">
            The sun setting on the plain of Arafat marks the end of the most important day of the year. Whether you stand on the dusty plains of Makkah or in the quiet of your own home, the doors of mercy remain wide open. 
          </p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-medium tracking-wide transition-all hover:shadow-lg hover:-translate-y-1">
            Learn more about Hajj
          </button>
        </FadeIn>
      </section>
      
      {/* Footer */}
      <footer className="py-12 text-center text-foreground/50 border-t border-border">
        <p className="text-sm">Created with reverence.</p>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={DayOfArafah} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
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

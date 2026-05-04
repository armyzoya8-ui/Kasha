import { Link } from "wouter";
import { Play, ArrowRight, Music, Disc, Video, Calendar, Instagram, Twitter, Youtube, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import heroImg from "@/assets/images/hero.png";
import profileImg from "@/assets/images/profile.png";
import album1Img from "@/assets/images/album1.png";
import album2Img from "@/assets/images/album2.png";
import video1Img from "@/assets/images/video1.png";
import video2Img from "@/assets/images/video2.png";
export default function Home() {
const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground font-mono" ref={containerRef}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <div className="font-sans font-bold text-xl uppercase tracking-tighter">
          KASHAMARAINGINE
        </div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-bold">
          <a href="#music" className="hover:text-primary transition-colors">Music</a>
          <a href="#videos" className="hover:text-primary transition-colors">Videos</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#tour" className="hover:text-primary transition-colors">Tour</a>
        </div>
        <Button variant="outline" className="rounded-none border-foreground text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary font-mono uppercase tracking-widest text-xs">
          Subscribe
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="absolute inset-0 bg-background/40 z-10 mix-blend-multiply" />
          <img 
            src={heroImg} 
            alt="Kashamaraingine on stage" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        
        <div className="relative z-20 text-center flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[12vw] leading-[0.8] font-sans font-extrabold uppercase tracking-tighter mix-blend-overlay text-white drop-shadow-[0_0_30px_rgba(255,0,60,0.5)]"
          >
            KASHAMARAINGINE
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 text-sm md:text-base max-w-md uppercase tracking-widest text-foreground/80 font-bold"
          >
            New Single "Midnight Confessions" Out Now
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-12"
          >
            <Button size="lg" className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-12 py-8 font-sans font-bold uppercase tracking-widest">
              Listen Now <Play className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-primary" />
        </motion.div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-32 px-6 md:px-12 lg:px-24 bg-background relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <h2 className="text-5xl md:text-7xl font-sans font-bold uppercase tracking-tighter">Releases</h2>
            <a href="#" className="hidden md:flex items-center text-sm uppercase tracking-widest hover:text-primary transition-colors">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden mb-6 bg-muted">
                <img src={album1Img} alt="Midnight Confessions" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="outline" className="rounded-full w-16 h-16 p-0 bg-transparent border-white text-white hover:bg-primary hover:border-primary">
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-sans font-bold uppercase">Midnight Confessions</h3>
                  <p className="text-muted-foreground mt-1">Single • 2024</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" size="icon" className="rounded-none hover:text-primary"><Music className="w-5 h-5" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-none hover:text-primary"><Disc className="w-5 h-5" /></Button>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group md:mt-24"
            >
              <div className="relative aspect-square overflow-hidden mb-6 bg-muted">
                <img src={album2Img} alt="Neon Shadows" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="outline" className="rounded-full w-16 h-16 p-0 bg-transparent border-white text-white hover:bg-primary hover:border-primary">
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-sans font-bold uppercase">Neon Shadows</h3>
                  <p className="text-muted-foreground mt-1">EP • 2023</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" size="icon" className="rounded-none hover:text-primary"><Music className="w-5 h-5" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-none hover:text-primary"><Disc className="w-5 h-5" /></Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="videos" className="py-32 bg-secondary text-secondary-foreground relative">
        <div className="max-w-[100rem] mx-auto px-6 md:px-12">
          <h2 className="text-5xl md:text-7xl font-sans font-bold uppercase tracking-tighter mb-16 text-center">Visuals</h2>
          
          <div className="space-y-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group cursor-pointer"
            >
              <div className="aspect-video w-full overflow-hidden bg-muted relative">
                <img src={video1Img} alt="Music Video 1" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-2 border-white/30 group-hover:border-primary flex items-center justify-center transition-colors duration-300 bg-background/20 backdrop-blur-sm">
                    <Play className="w-8 h-8 text-white group-hover:text-primary ml-2 transition-colors" />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <h3 className="text-3xl font-sans font-bold uppercase">Drive Fast, Die Slow (Official Video)</h3>
                <span className="text-primary font-bold">04:12</span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: cadence0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-video w-full overflow-hidden bg-muted relative mb-4">
                  <img src={video2Img} alt="Live Session" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-white/30 group-hover:border-primary flex items-center justify-center transition-colors duration-300">
                      <Play className="w-6 h-6 text-white group-hover:text-primary ml-1 transition-colors" />
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-sans font-bold uppercase">Warehouse Sessions: Live</h4>
              </motion.div>
              
              <div className="flex flex-col justify-center border-l border-white/10 pl-12">
                <h3 className="text-3xl font-sans font-bold uppercase mb-6 text-primary">More on YouTube</h3>
                <p className="text-muted-foreground mb-8 max-w-sm">Behind the scenes, live performances, and official music videos.</p>
                <Button variant="outline" className="w-fit rounded-none border-foreground text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary font-mono uppercase tracking-widest">
                  Subscribe Channel <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Profile */}
      <section id="about" className="py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-5xl md:text-7xl font-sans font-bold uppercase tracking-tighter mb-8 text-primary">The<br/>Artist</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Kashamaraingine blends razor-sharp rap cadence with confessional sung melodies, creating a soundscape that feels like a late-night drive through an empty city. 
              </p>
              <p>
                Emerging from the underground scene, their music is characterized by magnetic presence, modern production, and a slightly mysterious aura that draws listeners into their world.
              </p>
              <p className="text-foreground font-bold border-l-2 border-primary pl-4 py-2 my-8">
                "I don't make music for the daylight. I make music for the hours when you can't lie to yourself anymore."
              </p>
            </div>
            <div className="mt-12 flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-none hover:text-primary bg-secondary/50"><Instagram className="w-5 h-5" /></Button>
              <Button variant="ghost" size="icon" className="rounded-none hover:text-primary bg-secondary/50"><Twitter className="w-5 h-5" /></Button>
              <Button variant="ghost" size="icon" className="rounded-none hover:text-primary bg-secondary/50"><Youtube className="w-5 h-5" /></Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="absolute -inset-4 bg-primary/20 blur-2xl z-0 rounded-full" />
            <img src={profileImg} alt="Kashamaraingine Portrait" className="relative z-10 w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
        </div>
      </section>

      {/* Tour Dates */}
      <section id="tour" className="py-32 px-6 md:px-12 lg:px-24 bg-card border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-16">
            <h2 className="text-5xl md:text-7xl font-sans font-bold uppercase tracking-tighter">Live</h2>
            <p className="text-primary font-bold tracking-widest mt-4 md:mt-0">NOCTURNAL TOUR 2024</p>
          </div>

          <div className="space-y-0">
            {[
              { date: "OCT 12", city: "Los Angeles, CA", venue: "The Wiltern", status: "SOLD OUT" },
              { date: "OCT 14", city: "San Francisco, CA", venue: "The Warfield", status: "TICKETS" },
              { date: "OCT 18", city: "Chicago, IL", venue: "The Regency", status: "TICKETS" },
              { date: "OCT 24", city: "New York, NY", venue: "Terminal 5", status: "TICKETS" },
              { date: "OCT 26", city: "Toronto, ON", venue: "Danforth Music Hall", status: "TICKETS" },
            ].map((show, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col md:flex-row items-start md:items-center justify-between py-8 border-b border-white/10 hover:bg-white/5 transition-colors px-4 -mx-4"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 w-full md:w-auto mb-6 md:mb-0">
                  <span className="text-primary font-bold text-xl min-w-[100px]">{show.date}</span>
                  <div>
                    <h4 className="text-2xl font-sans font-bold uppercase">{show.city}</h4>
                    <p className="text-muted-foreground">{show.venue}</p>
                  </div>
                </div>
                <Button 
                  variant={show.status === "SOLD OUT" ? "ghost" : "default"} 
                  disabled={show.status === "SOLD OUT"}
                  className={`rounded-none uppercase tracking-widest font-bold w-full md:w-auto ${show.status !== "SOLD OUT" ? "bg-white text-black hover:bg-primary hover:text-white" : ""}`}
                >
                  {show.status}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <footer className="bg-background pt-32 pb-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-sans font-bold uppercase tracking-tighter mb-6 text-white drop-shadow-[0_0_15px_rgba(255,0,60,0.3)]">Join The Inner Circle</h2>
          <p className="text-muted-foreground mb-12">Get exclusive access to pre-sales, unreleased tracks, and nocturnal dispatches.</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="rounded-none bg-secondary/50 border-white/10 focus-visible:ring-primary focus-visible:border-primary h-14 uppercase tracking-widest text-center sm:text-left"
            />
            <Button type="submit" className="rounded-none h-14 px-8 bg-primary text-primary-foreground hover:bg-white hover:text-black font-bold uppercase tracking-widest transition-colors">
              Submit
            </Button>
          </form>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-muted-foreground">
          <div className="font-sans font-bold text-2xl uppercase tracking-tighter text-white mb-6 md:mb-0">
            KASHAMARAINGINE
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 uppercase tracking-widest text-xs font-bold mb-6 md:mb-0">
            <a href="#" className="hover:text-primary transition-colors">Spotify</a>
            <a href="#" className="hover:text-primary transition-colors">Apple Music</a>
            <a href="#" className="hover:text-primary transition-colors">Soundcloud</a>
            <a href="#" className="hover:text-primary transition-colors">Store</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
          
          <div className="text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Kashamaraingine. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
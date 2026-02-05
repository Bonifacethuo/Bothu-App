import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-interview.jpg";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-step opacity-50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-slide-up">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">AI-Powered Interview Coaching</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-foreground mb-6 leading-tight animate-slide-up-delay-1">
              Ace Your Interviews with{" "}
              <span className="text-gradient">AI-Powered Coaching!</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up-delay-2">
              Practice, optimize, and succeed in every interview. Get personalized
              feedback and real-time assistance to land your dream job.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up-delay-3">
              <Link to="/login">
                <Button
                  size="lg"
                  className="bg-gradient-cta text-accent-foreground hover:opacity-90 font-bold px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5 font-semibold px-8 py-6 text-lg transition-all duration-300"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start mt-12 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-display font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Users Helped</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-foreground">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative lg:order-last animate-float">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-hero rounded-3xl opacity-20 blur-xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/30 rounded-full blur-2xl" />
              
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-card">
                <img
                  src={heroImage}
                  alt="Professional in an interview session"
                  className="w-full h-auto object-cover"
                />
                
                {/* Floating card */}
                <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Interview in Progress</div>
                      <div className="text-sm text-muted-foreground">AI Assistant Active</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

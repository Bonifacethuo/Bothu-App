import { FileUp, MessageSquare, Headphones } from "lucide-react";

const steps = [
  {
    icon: FileUp,
    title: "Upload Your CV",
    description:
      "AI analyzes your resume and prepares you for interviews with personalized questions and insights.",
    color: "bg-blue-500",
    gradient: "from-blue-500/20 to-blue-600/10",
  },
  {
    icon: MessageSquare,
    title: "Practice Lab",
    description:
      "Simulated interview sessions with real-time feedback to sharpen your responses and build confidence.",
    color: "bg-purple-500",
    gradient: "from-purple-500/20 to-purple-600/10",
  },
  {
    icon: Headphones,
    title: "Live Assist",
    description:
      "Get instant AI suggestions during real interviews. Your secret weapon for on-the-spot guidance.",
    color: "bg-accent",
    gradient: "from-orange-500/20 to-orange-600/10",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-step" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Three Steps to{" "}
            <span className="text-gradient">Interview Success</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform guides you through every stage of your
            interview preparation journey.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="group relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-border to-transparent" />
              )}

              <div className="relative bg-card rounded-3xl p-8 shadow-card hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-border/50">
                {/* Step number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center shadow-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Decorative gradient */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

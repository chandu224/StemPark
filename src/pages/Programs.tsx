import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Users, BookOpen, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import stemClub from "@/assets/stem-club.jpg";
import academicSupport from "@/assets/academic-support.jpg";

const Programs = () => {
  const programs = [
    {
      title: "STEM Clubs",
      subtitle: "Hands-On Learning Experience",
      description: "Join our weekly STEM clubs where students collaborate on exciting projects in robotics, coding, and engineering. Perfect for ages 6-16.",
      image: stemClub,
      features: ["Weekly Sessions", "Small Group Sizes", "Project-Based Learning", "Ages 6-16"],
      icon: Users,
      color: "primary",
    },
    {
      title: "Academic Support",
      subtitle: "Personalized Tutoring",
      description: "One-on-one and small group tutoring in mathematics, science, and technology. Our certified tutors help students excel in their academics.",
      image: academicSupport,
      features: ["1-on-1 Sessions", "Flexible Scheduling", "All Grade Levels", "Progress Tracking"],
      icon: BookOpen,
      color: "accent",
    },
  ];

  const additionalPrograms = [
    {
      icon: Trophy,
      title: "Competitions",
      description: "Prepare for regional and national STEM competitions with our expert coaching.",
    },
    {
      icon: Calendar,
      title: "Summer Camps",
      description: "Intensive week-long camps during summer break focused on specific STEM topics.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-secondary py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            STEM Programs
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Beyond products, we offer transformative learning experiences that inspire creativity, critical thinking, and a love for innovation.
          </p>
        </div>
      </section>

      {/* Main Programs */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {programs.map((program, index) => (
              <div
                key={program.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-80 lg:h-96 object-cover"
                    />
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4 ${
                    program.color === "primary" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                  }`}>
                    <program.icon className="w-4 h-4" />
                    <span className="text-sm font-semibold">{program.subtitle}</span>
                  </div>
                  
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                    {program.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center">
                          <svg className="w-3 h-3 text-success-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to="/contact">
                    <Button variant={program.color === "primary" ? "default" : "cta"} size="lg" className="gap-2">
                      Enroll Now
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Programs */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              More Learning Opportunities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {additionalPrograms.map((program) => (
              <div key={program.title} className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <program.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{program.title}</h3>
                <p className="text-muted-foreground mb-4">{program.description}</p>
                <Link to="/contact" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-foreground text-background rounded-3xl p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your STEM Journey?
            </h2>
            <p className="text-background/70 mb-8 max-w-lg mx-auto">
              Contact us to learn more about our programs and find the perfect fit for your child.
            </p>
            <Link to="/contact">
              <Button variant="cta" size="xl" className="gap-2">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;

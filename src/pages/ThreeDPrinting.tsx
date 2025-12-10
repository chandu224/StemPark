import { Link } from "react-router-dom";
import { ArrowRight, Clock, Palette, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import product3dPrinter from "@/assets/product-3d-printer.jpg";

const ThreeDPrinting = () => {
  const pricingPlans = [
    { hours: 1, price: 15, popular: false },
    { hours: 5, price: 65, popular: true, savings: 10 },
    { hours: 10, price: 120, popular: false, savings: 30 },
  ];

  const features = [
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Book time slots that work for you, with extended hours available.",
    },
    {
      icon: Palette,
      title: "Multiple Materials",
      description: "Choose from PLA, ABS, PETG, and specialty filaments.",
    },
    {
      icon: Zap,
      title: "High Quality",
      description: "Professional-grade printers with excellent resolution.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Our team helps with design optimization and troubleshooting.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-foreground text-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold">3D PRINTER RENTAL</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-6">
                Turn Your Ideas Into Reality
              </h1>
              <p className="text-background/70 text-lg mb-8 max-w-lg">
                Access professional 3D printing without the investment. Perfect for prototyping, school projects, art, and more.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop">
                  <Button variant="cta" size="lg" className="gap-2">
                    Book Time Now
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="border-background text-background hover:bg-background hover:text-foreground">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={product3dPrinter}
                alt="3D Printer"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose the rental package that fits your project needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.hours}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-card border border-border"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2">{plan.hours} Hour{plan.hours > 1 ? "s" : ""}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    {plan.savings && (
                      <span className={`text-sm ml-2 ${plan.popular ? "text-primary-foreground/70" : "text-success"}`}>
                        Save ${plan.savings}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mb-6 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    ${(plan.price / plan.hours).toFixed(2)} per hour
                  </p>
                  <Link to="/shop">
                    <Button
                      variant={plan.popular ? "secondary" : "cta"}
                      className="w-full"
                    >
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Why Rent With Us?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 border border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="gradient-primary rounded-3xl p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Ready to Start Printing?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Book your printer time today and bring your creative projects to life.
            </p>
            <Link to="/shop">
              <Button variant="hero" size="xl" className="gap-2">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ThreeDPrinting;

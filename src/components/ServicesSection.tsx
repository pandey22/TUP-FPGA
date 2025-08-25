import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

         <div className="grid md:grid-cols-2 gap-8">
  {/* FPGA Engineers On-Demand */}
  <div className="aerospace-card p-8 hover-lift slide-up">
    <div className="flex items-center mb-6">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
        <Users className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">FPGA Engineers On-Demand</h3>
    </div>

    <div className="bg-muted p-6 rounded-lg mb-6">
      <p className="text-foreground leading-relaxed">
        Augment your team with engineers specialized in FPGA design and verification.
      </p>
    </div>
    <br />

    <div className="space-y-3">
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">RTL design for safety-critical avionics systems</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">IP integration and customization for aerospace-grade hardware</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">DO-254 documentation and compliance testing</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Fast turnaround for design changes and bug fixes during verification phases</span>
      </div>
    </div>
  </div>

  {/* End-to-End FPGA Development Services */}
  <div className="aerospace-card p-8 hover-lift slide-up">
    <div className="flex items-center mb-6">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
        <Settings className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">End-to-End FPGA Development Services</h3>
    </div>

    <div className="bg-muted p-6 rounded-lg mb-6">
      <p className="text-foreground leading-relaxed">
        Full lifecycle support for complex FPGA-based systems.
      </p>
    </div>
    <br />

    <div className="space-y-3">
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Requirements analysis and architecture definition</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">High-speed interface implementation (PCIe, DDR, ARINC)</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Functional verification using advanced simulation and hardware-in-the-loop</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Hardware bring-up and post-silicon validation for mission reliability</span>
      </div>
    </div>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
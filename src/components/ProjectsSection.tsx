import { useState } from "react";
import { Building, Rocket, Shield, Plane, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
  const projects = [
  {
    icon: Plane,
    client: "Boeing",
    project: "DO-254 FPGA Design for Avionics Control",
    description: "Boeing | DO-254 Compliant FPGA for Flight Control Systems",
    fullDetails: {
      problem: "Boeing required FPGA-based avionics logic for flight control systems with strict compliance under DO-254 Level A.",
      solution: "Developed RTL in VHDL, implemented high-speed ARINC-429 interfaces, and delivered complete DO-254 documentation. Verification conducted using UVM and constrained random testing.",
      impact: "Enabled timely FAA certification and enhanced reliability for flight-critical systems.",
      tools: "VHDL, QuestaSim, Xilinx Vivado, DO-254 framework, UVM."
    }
  },
  {
    icon: Shield,
    client: "L3Harris",
    project: "FPGA for Secure Tactical Communication",
    description: "L3Harris | FPGA-Based Encryption Engine for Defense Communications",
    fullDetails: {
      problem: "L3Harris needed an FPGA solution for secure tactical communication requiring high throughput and cryptographic processing in real time.",
      solution: "Designed custom RTL implementing AES encryption, integrated DMA engines for high-speed data transfer, and validated using hardware-in-the-loop testing.",
      impact: "Delivered a robust and secure communication platform deployed in multiple defense systems.",
      tools: "Verilog, Synplify Pro, Xilinx Ultrascale FPGAs, QuestaSim, DO-254 compliance."
    }
  },
  {
    icon: Rocket,
    client: "GE Aviation",
    project: "High-Speed FPGA Interface for Flight Displays",
    description: "GE Aviation | FPGA Interface for Avionics Display Systems",
    fullDetails: {
      problem: "GE Aviation needed FPGA logic for high-speed video streaming to cockpit displays with deterministic latency and fault tolerance.",
      solution: "Implemented PCIe Gen3 and custom serializers/deserializers for low-latency data paths, validated timing through STA and simulation.",
      impact: "Delivered seamless display performance, improving pilot situational awareness and system responsiveness.",
      tools: "VHDL, Xilinx Kintex Ultrascale, ModelSim, TCL scripting, DO-254 compliance processes."
    }
  },
  {
    icon: Rocket,
    client: "Northrop Grumman",
    project: "FPGA for Satellite Payload Processing",
    description: "Northrop Grumman | Radiation-Tolerant FPGA for Spaceborne Systems",
    fullDetails: {
      problem: "Northrop Grumman required FPGA logic for a satellite payload capable of surviving radiation effects and operating in low-power mode.",
      solution: "Selected radiation-hardened FPGAs, implemented fault-tolerant architectures with triple modular redundancy (TMR), and validated reliability under extreme thermal conditions.",
      impact: "Enabled uninterrupted payload operation in orbit, ensuring mission success.",
      tools: "VHDL, Microchip RTG4 FPGA, Riviera-PRO, radiation mitigation techniques."
    }
  }
];


  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
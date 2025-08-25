import { Button } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Accelerate Your  <span className="gradient-text">Aerospace FPGA Design? </span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
Let’s discuss how Teamup Tech can deliver DO-254 compliant FPGA solutions for your next aerospace or defense program.            </p>
            
            <div className="flex justify-center items-center">
              <a 
                href="mailto:engage@teamuptech.com"
                className="flex items-center text-primary hover:text-primary/80 transition-colors text-lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                engage@teamuptech.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
import { Link } from "wouter";
import { ArrowLeft, MessageCircle, Mail, Phone, Zap, CheckCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-primary hover:text-secondary transition-colors mb-8"
            data-testid="link-back-home"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to explore the future of Bitcoin? Connect with our team through your preferred channel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* WhatsApp Contact */}
          <div className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">WhatsApp</h3>
            <p className="text-muted-foreground mb-6">Quick chat for instant responses</p>
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 rounded-lg text-white font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300"
              data-testid="link-whatsapp"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Email Contact */}
          <div className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Email</h3>
            <p className="text-muted-foreground mb-6">Detailed inquiries and partnerships</p>
            <a 
              href="mailto:hello@bitgenz.com" 
              className="inline-flex items-center justify-center w-full bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-lg text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
              data-testid="link-email"
            >
              <Mail className="w-5 h-5 mr-2" />
              Send Email
            </a>
          </div>

          {/* Phone Contact */}
          <div className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-r from-secondary to-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Phone</h3>
            <p className="text-muted-foreground mb-6">Direct conversation with our team</p>
            <a 
              href="tel:+1234567890" 
              className="inline-flex items-center justify-center w-full bg-gradient-to-r from-secondary to-accent px-6 py-3 rounded-lg text-white font-semibold hover:from-cyan-600 hover:to-orange-600 transition-all duration-300"
              data-testid="link-phone"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <div className="glass-effect rounded-2xl p-8 mt-12">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">Why Choose BitGenZ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Lightning Fast Response</h4>
                <p className="text-muted-foreground">Get answers to your Bitcoin questions within minutes, not hours.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Expert Knowledge</h4>
                <p className="text-muted-foreground">Our team stays updated with the latest Bitcoin trends and market insights.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

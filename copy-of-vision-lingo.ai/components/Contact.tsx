import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "../hooks/use-toast";
import { Mail, MessageSquare, User, Loader2 } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Client
const supabase = createClient(
  'https://dbycfkfgtkwvlofqyrcp.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRieWNma2ZndGt3dmxvZnF5cmNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNDYxMjYsImV4cCI6MjA3OTkyMjEyNn0.W7whwpvBLt3-dd0nm-wpCYuDmKxcNCvyxwPWExK4sHs'
);

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
        const { error } = await supabase
            .from('contact_messages')
            .insert([{ name, email, message }]);

        if (error) throw error;

        toast({
            title: "Message Sent!",
            description: "Thank you for your feedback. We'll get back to you soon.",
        });

        // Reset form
        setName("");
        setEmail("");
        setMessage("");

    } catch (error: any) {
        console.error("Supabase Error:", error);
        toast({
            title: "Error",
            description: error.message || "Failed to send message",
            variant: "destructive",
        });
    } finally {
        setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-gold">
              Get In Touch
            </h2>
            <p className="text-xl text-foreground/80">
              Have questions or feedback? We'd love to hear from you
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 md:p-12 border-2 border-secondary shadow-[0_0_60px_rgba(255,215,0,0.3)] animate-fade-in">
            <form id="contactForm" onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="flex items-center text-sm font-medium text-gradient-gold">
                  <User className="w-4 h-4 mr-2 text-primary" />
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-2 border-secondary/50 focus:border-secondary"
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="flex items-center text-sm font-medium text-gradient-gold">
                  <Mail className="w-4 h-4 mr-2 text-primary" />
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-2 border-secondary/50 focus:border-secondary"
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="flex items-center text-sm font-medium text-gradient-gold">
                  <MessageSquare className="w-4 h-4 mr-2 text-primary" />
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us what you think..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-2 border-secondary/50 focus:border-secondary min-h-[150px]"
                  disabled={loading}
                />
              </div>

              <Button 
                type="submit" 
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all border-2 border-transparent hover:border-secondary text-white"
                disabled={loading}
              >
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                    </>
                ) : (
                    "Send Message"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
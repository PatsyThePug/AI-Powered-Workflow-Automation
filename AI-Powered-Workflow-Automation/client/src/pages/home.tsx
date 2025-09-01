import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Rocket, Brain, ServerCog, ChartLine, WandSparkles, Shield, Users, Twitter, Linkedin, Github, CheckCircle } from "lucide-react";
import { insertWaitlistEntrySchema, type InsertWaitlistEntry } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  // Fetch waitlist stats
  const { data: stats } = useQuery({
    queryKey: ["/api/waitlist/stats"],
  });

  // Form setup
  const form = useForm<InsertWaitlistEntry>({
    resolver: zodResolver(insertWaitlistEntrySchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  });

  // Waitlist signup mutation
  const waitlistMutation = useMutation({
    mutationFn: async (data: InsertWaitlistEntry) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist/stats"] });
      toast({
        title: "Welcome aboard!",
        description: "You'll be notified when we launch.",
      });
    },
    onError: (error: any) => {
      const message = error.message || "Something went wrong. Please try again.";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertWaitlistEntry) => {
    waitlistMutation.mutate(data);
  };

  const waitlistCount = stats?.count || 10000;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 py-6">
        <div className="container mx-auto px-6">
          <div className="glass-effect rounded-2xl px-8 py-4 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <Rocket className="text-white text-lg" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  VisionFlow
                </span>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-300">
                  About
                </a>
                <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-300">
                  Features
                </a>
                <a href="#waitlist" className="glass-effect px-6 py-2 rounded-xl hover:bg-white/20 transition-all duration-300">
                  Join Waitlist
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-6" id="waitlist">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-6">
                <motion.div 
                  className="inline-flex items-center glass-effect px-4 py-2 rounded-full text-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></span>
                  <span>Early Access Available</span>
                </motion.div>
                
                <motion.h1 
                  className="text-6xl lg:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    AI-Powered
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    Workflow
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Automation
                  </span>
                </motion.h1>
                
                <motion.p 
                  className="text-xl text-gray-300 leading-relaxed max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Transform your business processes with intelligent automation. VisionFlow uses cutting-edge AI to 
                  streamline workflows, reduce manual tasks, and boost productivity by up to 300%.
                </motion.p>
              </div>

              {/* Stats */}
              <motion.div 
                className="grid grid-cols-3 gap-8 pt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="text-center" data-testid="stat-users-waiting">
                  <div className="text-3xl font-bold text-emerald-400">
                    {waitlistCount.toLocaleString()}+
                  </div>
                  <div className="text-gray-400 text-sm">Users Waiting</div>
                </div>
                <div className="text-center" data-testid="stat-productivity-boost">
                  <div className="text-3xl font-bold text-blue-400">300%</div>
                  <div className="text-gray-400 text-sm">Productivity Boost</div>
                </div>
                <div className="text-center" data-testid="stat-ai-automation">
                  <div className="text-3xl font-bold text-purple-400">24/7</div>
                  <div className="text-gray-400 text-sm">AI Automation</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Waitlist Form */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-3xl"></div>
                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-4">Join the Revolution</h2>
                    <p className="text-gray-300">
                      Be among the first to experience the future of workflow automation. Early access launching soon.
                    </p>
                  </div>

                  {!isSubmitted ? (
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="waitlist-form">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name
                          </Label>
                          <Input
                            id="fullName"
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                            data-testid="input-full-name"
                            {...form.register("fullName")}
                          />
                          {form.formState.errors.fullName && (
                            <p className="text-red-400 text-sm mt-1" data-testid="error-full-name">
                              {form.formState.errors.fullName.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                            data-testid="input-email"
                            {...form.register("email")}
                          />
                          {form.formState.errors.email && (
                            <p className="text-red-400 text-sm mt-1" data-testid="error-email">
                              {form.formState.errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={waitlistMutation.isPending}
                        className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-purple-500/50"
                        data-testid="button-join-waitlist"
                      >
                        {waitlistMutation.isPending ? (
                          <span className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Joining...
                          </span>
                        ) : (
                          "Join the Waitlist"
                        )}
                      </Button>
                    </form>
                  ) : (
                    <div className="glass-effect p-6 rounded-xl border-emerald-500/50" data-testid="success-message">
                      <div className="flex items-center text-emerald-400 justify-center">
                        <CheckCircle className="mr-3 h-6 w-6" />
                        <span className="text-lg font-semibold">Welcome aboard! You'll be notified when we launch.</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400" data-testid="text-waitlist-count">
                      Join {waitlistCount.toLocaleString()}+ professionals already on our waitlist
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                About VisionFlow
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We're revolutionizing how businesses handle workflows with AI-powered automation that learns, 
              adapts, and optimizes your processes in real-time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI-Powered Intelligence",
                description: "Advanced machine learning algorithms that understand your business processes and optimize them automatically.",
                gradient: "from-purple-500 to-blue-500"
              },
              {
                icon: ServerCog,
                title: "Seamless Integration",
                description: "Connect with your existing tools and platforms without disrupting your current workflow.",
                gradient: "from-blue-500 to-emerald-500"
              },
              {
                icon: ChartLine,
                title: "Real-time Analytics",
                description: "Get instant insights into your workflow performance with comprehensive analytics and reporting.",
                gradient: "from-emerald-500 to-purple-500"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass-card rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                data-testid={`feature-card-${index}`}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-400 to-purple-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the tools that will transform your business operations
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {[
                {
                  icon: WandSparkles,
                  title: "Smart Automation",
                  description: "AI learns your patterns and automates repetitive tasks without manual configuration.",
                  gradient: "from-purple-500 to-blue-500"
                },
                {
                  icon: Shield,
                  title: "Enterprise Security",
                  description: "Bank-level encryption and compliance with international security standards.",
                  gradient: "from-blue-500 to-emerald-500"
                },
                {
                  icon: Users,
                  title: "Team Collaboration",
                  description: "Built-in collaboration tools that keep your team synchronized and productive.",
                  gradient: "from-emerald-500 to-purple-500"
                }
              ].map((feature, index) => (
                <div key={feature.title} className="glass-card rounded-2xl p-6 hover:bg-white/10 transition-all duration-300" data-testid={`detailed-feature-${index}`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}>
                      <feature.icon className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-300">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-20 rounded-3xl"></div>
                <div className="relative z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                    alt="Analytics dashboard showing workflow automation metrics" 
                    className="rounded-2xl shadow-2xl w-full h-auto"
                    data-testid="img-dashboard"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className="glass-card rounded-2xl p-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Rocket className="text-white text-lg" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    VisionFlow
                  </span>
                </div>
                <p className="text-gray-300 mb-6">
                  Transforming businesses through intelligent workflow automation. Join the revolution today.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300" data-testid="link-twitter">
                    <Twitter className="text-gray-300" />
                  </a>
                  <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300" data-testid="link-linkedin">
                    <Linkedin className="text-gray-300" />
                  </a>
                  <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300" data-testid="link-github">
                    <Github className="text-gray-300" />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-features">Features</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-pricing">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-security">Security</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-updates">Updates</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-about">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-blog">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-careers">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors" data-testid="link-contact">Contact</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 mt-8 pt-8 text-center">
              <p className="text-gray-400" data-testid="text-copyright">© 2024 VisionFlow. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

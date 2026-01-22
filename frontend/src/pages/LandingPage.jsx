import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Zap, Layout, Shield, Terminal } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">SaveSnip</span>
          </div>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link to="/dashboard" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 bg-white text-black text-sm font-medium rounded-full hover:bg-zinc-200 transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background Gradients */}
        <div className="absolute top-0 inset-x-0 h-[500px] overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-400 mb-6 backdrop-blur-sm">
              v1.0 is now live
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Code at the speed<br />of thought.
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Save, organize, and share your code snippets instantly. 
              The developer-first platform designed for modern engineering teams.
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <Link 
                to="/register" 
                className="px-8 py-3 bg-gradient-primary rounded-lg font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                Start for free <ArrowRight className="w-4 h-4" />
              </Link>
              <a 
                href="#features" 
                className="px-8 py-3 bg-white/5 border border-white/10 rounded-lg font-medium text-white hover:bg-white/10 transition-colors"
              >
                View demo
              </a>
            </div>
          </motion.div>

          {/* Code Editor Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-4xl"
          >
            <div className="rounded-xl border border-white/10 bg-surface/50 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex-1 text-center text-xs font-medium text-zinc-500 font-mono">
                  snippet.ts
                </div>
              </div>
              <div className="p-6 text-left font-mono text-sm overflow-x-auto">
                <pre className="text-zinc-300">
                  <span className="text-purple-400">function</span> <span className="text-blue-400">optimizeData</span>(data: <span className="text-yellow-400">Data</span>[]) {'{'} <br/>
                  {'  '} <span className="text-purple-400">return</span> data.<span className="text-blue-400">filter</span>(item ={'>'} item.isValid)<br/>
                  {'    '}.<span className="text-blue-400">map</span>(item ={'>'} ({'{'}<br/>
                  {'      '}...item,<br/>
                  {'      '}processed: <span className="text-orange-400">true</span>,<br/>
                  {'      '}timestamp: <span className="text-blue-400">Date</span>.<span className="text-blue-400">now</span>()<br/>
                  {'    '}));<br/>
                  {'}'}
                </pre>
              </div>
            </div>
            
            {/* Glow effect behind mockup */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-20 blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-yellow-400" />}
              title="Instant Access"
              description="Retrieve any snippet in milliseconds with our global shortcut-powered search."
            />
            <FeatureCard 
              icon={<Layout className="w-6 h-6 text-blue-400" />}
              title="Team Sync"
              description="Share collections with your team. Updates propagate instantly to everyone."
            />
            <FeatureCard 
              icon={<Terminal className="w-6 h-6 text-purple-400" />}
              title="Polyglot"
              description="Syntax highlighting for 25+ languages. Monaco editor built-in."
            />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p>© 2026 SaveSnip. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-2xl bg-surface/30 border border-white/5 backdrop-blur-sm hover:border-white/10 transition-colors"
    >
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-zinc-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { TrendingDown, Target, Brain, FileText, BarChart3, Zap } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning identifies hidden patterns in your churn data'
    },
    {
      icon: BarChart3,
      title: 'Interactive Analytics',
      description: 'Drill down into your data with powerful visualization tools'
    },
    {
      icon: FileText,
      title: 'Smart Survey Generation',
      description: 'Automatically generate targeted surveys to validate hypotheses'
    },
    {
      icon: Target,
      title: 'Actionable Recommendations',
      description: 'Get clear, prioritized action plans with effort estimates'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Churn Detective</h1>
              <p className="text-xs text-slate-500">AI-Powered Retention Intelligence</p>
            </div>
          </div>
          <Button onClick={() => navigate('/dashboard')} size="lg" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 transition-all duration-300">
            Launch Dashboard
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Reduce Trial Churn by up to 40%
          </div>
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Discover Why Users Leave
            <span className="block mt-2 bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Before They Do
            </span>
          </h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            The AI-powered analytics platform that identifies the single most impactful action to reduce your trial-to-paid churn rate. Get clear, data-driven recommendations in minutes.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/dashboard')} size="lg" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-lg px-8 py-6 transition-all duration-300 shadow-lg hover:shadow-xl">
              Start Analysis
            </Button>
            <Button onClick={() => navigate('/dashboard')} variant="outline" size="lg" className="text-lg px-8 py-6 border-2 border-slate-300 hover:border-teal-500 hover:bg-teal-50 transition-all duration-300">
              View Demo Data
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Everything You Need to Fight Churn</h3>
          <p className="text-lg text-slate-600">Powerful features designed for subscription business owners</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-teal-500 transition-all duration-300 hover:shadow-lg group cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-slate-600">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h3>
          <p className="text-lg text-slate-600">Four simple steps to actionable insights</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Upload Data', desc: 'Import your churn data or use mock dataset' },
            { step: '02', title: 'AI Analysis', desc: 'Our AI identifies key correlations and patterns' },
            { step: '03', title: 'Generate Survey', desc: 'Validate hypotheses with smart surveys' },
            { step: '04', title: 'Take Action', desc: 'Implement prioritized recommendations' }
          ].map((item, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-teal-100 mb-4">{item.step}</div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h4>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Card className="bg-gradient-to-br from-teal-500 to-blue-600 border-0 shadow-2xl">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Reduce Your Churn Rate?</h3>
            <p className="text-xl text-teal-50 mb-8 max-w-2xl mx-auto">
              Join hundreds of SaaS companies using AI to make data-driven retention decisions
            </p>
            <Button onClick={() => navigate('/dashboard')} size="lg" variant="secondary" className="bg-white text-teal-600 hover:bg-teal-50 text-lg px-8 py-6 transition-all duration-300 shadow-lg hover:shadow-xl">
              Get Started Now
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-slate-600">
          <p>&copy; 2025 Churn Detective. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
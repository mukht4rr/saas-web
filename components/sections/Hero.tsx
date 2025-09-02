'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Play, 
  CheckCircle, 
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

const stats = [
  { label: 'Active Users', value: '10K+', icon: Users },
  { label: 'Growth Rate', value: '300%', icon: TrendingUp },
  { label: 'Uptime', value: '99.9%', icon: Zap },
];

const features = [
  'No setup fees or hidden costs',
  '24/7 customer support',
  'Advanced analytics dashboard',
  'Seamless integrations'
];

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="flex justify-center lg:justify-start">
              <Badge variant="secondary" className="px-4 py-2 bg-blue-100 text-blue-800 border-0">
                🚀 New: AI-Powered Analytics Dashboard
              </Badge>
            </div>

            {/* Heading */}
            <div className="space-y-4 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Streamline Your{' '}
                <span className="text-gradient">Business Operations</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Transform your workflow with our powerful SaaS platform. 
                Automate processes, boost productivity, and scale your business 
                with confidence.
              </p>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div 
                  key={feature}
                  className={`flex items-center space-x-3 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
              <Link href="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="group">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={stat.label}
                    className={`text-center lg:text-left ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${index * 150 + 500}ms` }}
                  >
                    <div className="flex items-center justify-center lg:justify-start mb-2">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual */}
          <div className={`relative ${isVisible ? 'animate-scale-up' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Placeholder for dashboard mockup */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl shadow-2xl transform rotate-3 opacity-20" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl transform -rotate-3 opacity-40" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border">
                <div className="space-y-6">
                  {/* Mock header */}
                  <div className="flex items-center justify-between">
                    <div className="h-8 bg-gray-200 rounded w-32"></div>
                    <div className="h-8 w-8 bg-blue-500 rounded-full"></div>
                  </div>
                  
                  {/* Mock stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="h-4 bg-blue-200 rounded w-16 mb-2"></div>
                      <div className="h-6 bg-blue-600 rounded w-12"></div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="h-4 bg-green-200 rounded w-16 mb-2"></div>
                      <div className="h-6 bg-green-600 rounded w-12"></div>
                    </div>
                  </div>
                  
                  {/* Mock chart */}
                  <div className="bg-gray-50 rounded-lg p-4 h-32 flex items-end space-x-2">
                    {[40, 70, 45, 80, 60, 90, 75].map((height, i) => (
                      <div 
                        key={i}
                        className="bg-blue-500 rounded-t flex-1 opacity-75"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
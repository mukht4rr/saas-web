'use client';

import { useState } from 'react';
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  Smartphone, 
  Cloud,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Performance',
    description: 'Built with modern technology stack ensuring 99.9% uptime and millisecond response times.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SOC 2 compliance, and advanced threat protection keep your data safe.',
    color: 'from-green-400 to-blue-500',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time insights and comprehensive reporting to make data-driven decisions.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Seamless collaboration tools with real-time updates and project management features.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Fully responsive design and dedicated mobile apps for iOS and Android platforms.',
    color: 'from-indigo-400 to-purple-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Integration',
    description: 'Connect with 100+ popular services including AWS, Google Cloud, and Microsoft Azure.',
    color: 'from-teal-400 to-green-500',
  },
];

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for{' '}
            <span className="text-gradient">Modern Businesses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to streamline operations, boost productivity, 
            and scale your business efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="relative group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${feature.color} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    {hoveredIndex === index && (
                      <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl blur-xl opacity-30 animate-pulse`} />
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className={`transform transition-all duration-300 ${
                    hoveredIndex === index 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-2 opacity-0'
                  }`}>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0">
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Explore All Features
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
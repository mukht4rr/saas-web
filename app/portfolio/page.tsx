'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Filter,
  ExternalLink,
  Play,
  Star,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  'All',
  'E-commerce',
  'Healthcare',
  'Finance',
  'Manufacturing',
  'Education'
];

const portfolioItems = [
  {
    id: 1,
    title: 'E-commerce Automation Platform',
    category: 'E-commerce',
    description: 'Complete order management and inventory automation system for a leading online retailer.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Efficiency Increase', value: '300%' },
      { metric: 'Cost Reduction', value: '45%' },
      { metric: 'Processing Time', value: '-80%' }
    ],
    tags: ['Automation', 'Integration', 'Analytics'],
    featured: true
  },
  {
    id: 2,
    title: 'Hospital Management System',
    category: 'Healthcare',
    description: 'Streamlined patient workflow and resource management for a 500-bed hospital network.',
    image: 'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Patient Wait Time', value: '-60%' },
      { metric: 'Staff Productivity', value: '+40%' },
      { metric: 'Data Accuracy', value: '99.8%' }
    ],
    tags: ['Healthcare', 'Workflow', 'Compliance'],
    featured: false
  },
  {
    id: 3,
    title: 'Financial Data Analytics',
    category: 'Finance',
    description: 'Real-time financial reporting and risk assessment platform for investment management.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Report Generation', value: '10x Faster' },
      { metric: 'Risk Detection', value: '+95%' },
      { metric: 'Compliance Score', value: '100%' }
    ],
    tags: ['Analytics', 'Real-time', 'Compliance'],
    featured: true
  },
  {
    id: 4,
    title: 'Manufacturing Quality Control',
    category: 'Manufacturing',
    description: 'AI-powered quality control and production optimization system.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Defect Reduction', value: '-85%' },
      { metric: 'Production Efficiency', value: '+55%' },
      { metric: 'Quality Score', value: '99.5%' }
    ],
    tags: ['AI/ML', 'Quality Control', 'IoT'],
    featured: false
  },
  {
    id: 5,
    title: 'Educational Platform Integration',
    category: 'Education',
    description: 'Unified learning management system connecting multiple educational tools.',
    image: 'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Student Engagement', value: '+70%' },
      { metric: 'Teacher Efficiency', value: '+50%' },
      { metric: 'System Uptime', value: '99.9%' }
    ],
    tags: ['Education', 'Integration', 'User Experience'],
    featured: false
  },
  {
    id: 6,
    title: 'Supply Chain Optimization',
    category: 'Manufacturing',
    description: 'End-to-end supply chain visibility and optimization platform.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600',
    results: [
      { metric: 'Cost Savings', value: '$2.5M' },
      { metric: 'Delivery Time', value: '-35%' },
      { metric: 'Visibility', value: '100%' }
    ],
    tags: ['Supply Chain', 'Optimization', 'Visibility'],
    featured: true
  }
];

const stats = [
  { label: 'Projects Completed', value: '200+', icon: Star },
  { label: 'Success Rate', value: '98%', icon: TrendingUp },
  { label: 'Happy Clients', value: '150+', icon: Users },
  { label: 'Industries Served', value: '25+', icon: Zap },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const filteredItems = selectedCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-20 lg:pt-28 pb-16 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
                Our Work
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Success Stories &{' '}
                <span className="text-gradient">Case Studies</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover how we've helped businesses across industries transform 
                their operations and achieve remarkable results.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`${
                    selectedCategory === category
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredItems.map((item, index) => (
                <Card
                  key={item.id}
                  className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 ${
                    item.featured ? 'lg:col-span-2' : ''
                  }`}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className={`grid ${item.featured ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-0`}>
                    {/* Image */}
                    <div className="relative aspect-video lg:aspect-square overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button size="sm" variant="secondary" className="bg-white text-blue-600">
                          <Play className="w-4 h-4 mr-2" />
                          View Case Study
                        </Button>
                      </div>
                      {item.featured && (
                        <Badge className="absolute top-4 left-4 bg-green-600">
                          Featured
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <CardContent className="p-8">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {item.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Results */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        {item.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="text-center">
                            <div className="text-2xl font-bold text-blue-600">
                              {result.value}
                            </div>
                            <div className="text-xs text-gray-600">
                              {result.metric}
                            </div>
                          </div>
                        ))}
                      </div>

                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`text-blue-600 hover:text-blue-700 p-0 transition-all duration-300 ${
                          hoveredItem === item.id ? 'translate-x-2' : ''
                        }`}
                      >
                        Read Full Case Study
                        <ExternalLink className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help transform your business operations 
              and achieve remarkable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  View Our Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
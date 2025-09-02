'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Play,
  Award,
  TrendingUp,
  Users,
  Heart
} from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: 'Jennifer Walsh',
    role: 'CEO',
    company: 'Digital Dynamics',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'TechFlow transformed our entire operation. We saw a 300% increase in efficiency within the first month. The automation features are incredible and the support team is outstanding.',
    results: {
      metric: 'Efficiency Increase',
      value: '300%'
    },
    featured: true
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Operations Director',
    company: 'InnovateCorp',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'The analytics dashboard gives us insights we never had before. Decision-making is now data-driven and our ROI has improved significantly.',
    results: {
      metric: 'ROI Improvement',
      value: '250%'
    },
    featured: false
  },
  {
    id: 3,
    name: 'Sarah Rodriguez',
    role: 'CTO',
    company: 'TechStart Solutions',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'Implementation was seamless and the learning curve was minimal. Our team was productive from day one. The integration capabilities are exactly what we needed.',
    results: {
      metric: 'Time to Value',
      value: '1 Day'
    },
    featured: true
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Founder',
    company: 'GrowthLab',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'Customer support is phenomenal. Any question or issue is resolved within hours. The platform scales beautifully as we grow.',
    results: {
      metric: 'Support Response',
      value: '<2 Hours'
    },
    featured: false
  },
  {
    id: 5,
    name: 'Lisa Park',
    role: 'VP of Operations',
    company: 'Streamline Inc',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'The workflow automation has eliminated manual errors and saved us countless hours. Our team can now focus on strategic initiatives instead of repetitive tasks.',
    results: {
      metric: 'Time Saved',
      value: '40 hrs/week'
    },
    featured: false
  },
  {
    id: 6,
    name: 'Robert Kim',
    role: 'Managing Director',
    company: 'Efficiency Pro',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    content: 'TechFlow has been a game-changer for our business. The platform is intuitive, powerful, and has helped us scale operations without adding overhead.',
    results: {
      metric: 'Cost Reduction',
      value: '35%'
    },
    featured: true
  }
];

const stats = [
  { label: 'Customer Satisfaction', value: '98%', icon: Heart },
  { label: 'Average Rating', value: '4.9/5', icon: Star },
  { label: 'Success Stories', value: '500+', icon: Award },
  { label: 'Growth Rate', value: '300%', icon: TrendingUp },
];

const videoTestimonials = [
  {
    id: 1,
    name: 'Alex Johnson',
    company: 'TechCorp',
    thumbnail: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=600',
    duration: '2:30'
  },
  {
    id: 2,
    name: 'Maria Garcia',
    company: 'InnovateNow',
    thumbnail: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    duration: '1:45'
  },
  {
    id: 3,
    name: 'James Wilson',
    company: 'ScaleUp',
    thumbnail: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=600',
    duration: '3:15'
  }
];

export default function TestimonialsPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const featuredTestimonials = testimonials.filter(t => t.featured);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === featuredTestimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? featuredTestimonials.length - 1 : prev - 1
    );
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-20 lg:pt-28 pb-16 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
                Customer Stories
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                What Our Customers{' '}
                <span className="text-gradient">Say About Us</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Real stories from real customers who have transformed their 
                businesses with TechFlow's powerful automation platform.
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

        {/* Featured Testimonial Carousel */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Featured Success Stories
              </h2>
              <p className="text-xl text-gray-600">
                Hear directly from our customers about their transformation journey
              </p>
            </div>

            <div className="relative">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2">
                    {/* Image */}
                    <div className="relative aspect-square lg:aspect-auto">
                      <Image
                        src={featuredTestimonials[currentTestimonial]?.image}
                        alt={featuredTestimonials[currentTestimonial]?.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className="h-5 w-5 text-yellow-400 fill-current" 
                          />
                        ))}
                      </div>

                      <Quote className="h-8 w-8 text-blue-600 mb-4" />
                      
                      <blockquote className="text-lg lg:text-xl text-gray-700 mb-6 leading-relaxed">
                        "{featuredTestimonials[currentTestimonial]?.content}"
                      </blockquote>

                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <div className="font-semibold text-gray-900">
                            {featuredTestimonials[currentTestimonial]?.name}
                          </div>
                          <div className="text-gray-600">
                            {featuredTestimonials[currentTestimonial]?.role} at {featuredTestimonials[currentTestimonial]?.company}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">
                            {featuredTestimonials[currentTestimonial]?.results.value}
                          </div>
                          <div className="text-sm text-gray-600">
                            {featuredTestimonials[currentTestimonial]?.results.metric}
                          </div>
                        </div>
                      </div>

                      {/* Navigation */}
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {featuredTestimonials.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentTestimonial(index)}
                              className={`w-3 h-3 rounded-full transition-colors ${
                                index === currentTestimonial 
                                  ? 'bg-blue-600' 
                                  : 'bg-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={prevTestimonial}
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={nextTestimonial}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* All Testimonials Grid */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Customer Reviews
              </h2>
              <p className="text-xl text-gray-600">
                See what our customers have to say about their experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card 
                  key={testimonial.id}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="h-4 w-4 text-yellow-400 fill-current" 
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <Quote className="h-6 w-6 text-blue-600 mb-3" />
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="mt-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-600">
                          {testimonial.results.value}
                        </div>
                        <div className="text-xs text-gray-600">
                          {testimonial.results.metric}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Video Testimonials
              </h2>
              <p className="text-xl text-gray-600">
                Watch our customers share their success stories
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {videoTestimonials.map((video, index) => (
                <Card 
                  key={video.id}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={video.thumbnail}
                      alt={video.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="h-6 w-6 text-blue-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {video.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {video.company}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Trusted by Industry Leaders
              </h2>
              <p className="text-xl text-gray-600">
                Join thousands of companies that rely on TechFlow
              </p>
            </div>

            {/* Company Logos */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
              {[...Array(6)].map((_, index) => (
                <div 
                  key={index}
                  className="bg-gray-200 h-12 rounded-lg flex items-center justify-center"
                >
                  <span className="text-gray-500 font-semibold text-sm">
                    Company {index + 1}
                  </span>
                </div>
              ))}
            </div>

            {/* Awards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Best SaaS Platform 2024
                  </h3>
                  <p className="text-gray-600 text-sm">
                    TechCrunch Awards
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <Star className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Top Rated Solution
                  </h3>
                  <p className="text-gray-600 text-sm">
                    G2 Software Reviews
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Fastest Growing
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Inc. 5000 List
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Start your transformation journey today and see why thousands 
              of businesses trust TechFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Check, 
  Star,
  Zap,
  Building,
  Rocket,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses and startups',
    price: 29,
    icon: Zap,
    popular: false,
    features: [
      'Up to 5 team members',
      'Basic automation workflows',
      '1,000 monthly operations',
      'Email support',
      'Basic analytics',
      'Mobile app access',
      '5GB storage'
    ],
    cta: 'Start Free Trial'
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses',
    price: 79,
    icon: Building,
    popular: true,
    features: [
      'Up to 25 team members',
      'Advanced automation workflows',
      '10,000 monthly operations',
      'Priority support',
      'Advanced analytics & reporting',
      'Mobile app access',
      '50GB storage',
      'Custom integrations',
      'API access'
    ],
    cta: 'Get Started'
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: 199,
    icon: Rocket,
    popular: false,
    features: [
      'Unlimited team members',
      'Custom automation workflows',
      'Unlimited operations',
      '24/7 dedicated support',
      'Enterprise analytics',
      'Mobile app access',
      'Unlimited storage',
      'Custom integrations',
      'Full API access',
      'Single Sign-On (SSO)',
      'Advanced security',
      'Custom onboarding'
    ],
    cta: 'Contact Sales'
  }
];

const services = [
  {
    title: 'Workflow Automation',
    description: 'Streamline repetitive tasks and processes with intelligent automation.',
    features: [
      'Visual workflow builder',
      'Pre-built templates',
      'Conditional logic',
      'Multi-step processes'
    ]
  },
  {
    title: 'Data Analytics',
    description: 'Transform your data into actionable insights with powerful analytics.',
    features: [
      'Real-time dashboards',
      'Custom reports',
      'Predictive analytics',
      'Data visualization'
    ]
  },
  {
    title: 'Team Collaboration',
    description: 'Enhance productivity with seamless team collaboration tools.',
    features: [
      'Project management',
      'Real-time chat',
      'File sharing',
      'Task assignment'
    ]
  },
  {
    title: 'Integration Hub',
    description: 'Connect with 100+ popular business applications and services.',
    features: [
      'CRM integration',
      'Marketing tools',
      'Accounting software',
      'Communication platforms'
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-20 lg:pt-28 pb-16 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
                Services & Pricing
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Choose the Perfect Plan for{' '}
                <span className="text-gradient">Your Business</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Flexible pricing options designed to grow with your business. 
                Start free, upgrade anytime, cancel whenever you want.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <Card 
                    key={plan.name}
                    className={`relative ${
                      plan.popular 
                        ? 'border-2 border-blue-500 shadow-xl scale-105' 
                        : 'border shadow-lg'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-blue-600 text-white px-4 py-1">
                          <Star className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-8">
                      <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${
                        plan.popular 
                          ? 'bg-blue-600' 
                          : 'bg-gray-100'
                      }`}>
                        <Icon className={`h-6 w-6 ${
                          plan.popular ? 'text-white' : 'text-gray-600'
                        }`} />
                      </div>
                      <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                      <p className="text-gray-600">{plan.description}</p>
                      <div className="mt-4">
                        <span className="text-4xl font-bold">${plan.price}</span>
                        <span className="text-gray-600">/month</span>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <Button 
                        className={`w-full ${
                          plan.popular
                            ? 'bg-blue-600 hover:bg-blue-700'
                            : 'bg-gray-900 hover:bg-gray-800'
                        }`}
                        size="lg"
                      >
                        {plan.cta}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">
                All plans include a 14-day free trial. No credit card required.
              </p>
              <Link href="/contact" className="text-blue-600 hover:text-blue-700 font-medium">
                Need a custom plan? Contact our sales team →
              </Link>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Core Services & Features
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive tools and services designed to transform 
                your business operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={service.title} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                          <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of businesses that trust TechFlow to streamline 
              their operations and boost productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Schedule Demo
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
'use client';

import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import { Phone, Mail, MessageCircle, HelpCircle, Wifi, Settings, FileText, Clock } from 'lucide-react';

export default function SupportPage() {
  const supportServices = [
    {
      icon: Wifi,
      title: 'Connection Issues',
      description: 'Problems with internet connectivity, slow',
      color: 'blue'
    },
    {
      icon: Settings,
      title: 'Technical Setup',
      description: 'Router configuration, WiFi setup, and device connectivity',
      color: 'green'
    },
    {
      icon: FileText,
      title: 'Billing & Plans',
      description: 'Payment issues, plan changes, and account management',
      color: 'orange'
    },
    {
      icon: HelpCircle,
      title: 'General Support',
      description: 'General questions about our services and policies',
      color: 'purple'
    }
  ];

  const quickSolutions = [
    {
      title: 'Check Router Power',
      description: 'Ensure your router is powered on and all lights are green',
      icon: Wifi
    },
    {
      title: 'Restart Router',
      description: 'Unplug your router for 30 seconds and plug it back in',
      icon: Settings
    },
    {
      title: 'Check Cables',
      description: 'Verify all cables are properly connected and not damaged',
      icon: HelpCircle
    },
    {
      title: 'Contact Support',
      description: 'If issues persist, contact our 24/7 support team',
      icon: Phone
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      orange: 'bg-orange-100 text-orange-600',
      purple: 'bg-purple-100 text-purple-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <>
      <main 
        className="min-h-screen relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/bg-img.avif')"
        }}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-blue-200/80 z-0"></div>
        
        {/* Content */}
        <div className="relative z-10">
          <Navigation />
      
      <div className="container-custom py-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">24/7 Support Center</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help you 24/7. Get instant support for any technical issues, 
            billing questions, or general inquiries about our services.
          </p>
        </div>

        {/* Support Services */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Can We Help You?</h2>
            <p className="text-xl text-gray-600">Choose a category to get started</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportServices.map((category, index) => (
              <div key={index} className="card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer">
                <div className={`inline-flex p-4 rounded-2xl mb-6 ${getIconColor(category.color)}`}>
                  <category.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 leading-relaxed">{category.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Solutions */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Solutions</h2>
            <p className="text-xl text-gray-600">Try these solutions before contacting support</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {quickSolutions.map((solution, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <solution.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{solution.title}</h3>
                    <p className="text-gray-600">{solution.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Methods */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600">Multiple ways to reach our support team</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Phone Support */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Phone Support</h3>
              <p className="text-gray-600 mb-4">Speak directly with our technical experts</p>
              <div className="space-y-2 mb-6">
                <a href="tel:9300017002" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-200">9300017002</a>
                <div className="text-sm text-gray-500">Available 24/7</div>
              </div>
              <a href="tel:9300017002" className="w-full btn-primary block text-center">
                Call Now
              </a>
            </div>

            {/* Live Chat */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Phone Support</h3>
              <p className="text-gray-600 mb-4">Get instant help via phone</p>
              <div className="space-y-2 mb-6">
                <div className="text-lg font-semibold text-green-600">Online Now</div>
                <div className="text-sm text-gray-500">Average response: 2 min</div>
              </div>
                             <button className="w-full btn-secondary" onClick={() => window.location.href = '/contact'}>
                 Call Support
               </button>
            </div>

            {/* Email Support */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Mail className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email Support</h3>
              <p className="text-gray-600 mb-4">Send us a detailed message</p>
              <div className="space-y-2 mb-6">
                <a href="mailto:amit.ku.ch@gmail.com" className="text-lg font-semibold text-orange-600 hover:text-orange-700 transition-colors duration-200">amit.ku.ch@gmail.com</a>
                <div className="text-sm text-gray-500">Response within 4 hours</div>
              </div>
              <a href="mailto:amit.ku.ch@gmail.com" className="w-full btn-outline block text-center">
                Send Email
              </a>
            </div>
          </div>
        </div>

        {/* Business Hours */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Business Hours</h2>
              <p className="text-xl text-blue-100">We're here when you need us</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Monday - Friday</div>
                <div className="text-blue-100">9:00 AM - 6:00 PM</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Saturday</div>
                <div className="text-blue-100">9:00 AM - 2:00 PM</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Sunday</div>
                <div className="text-blue-100">Closed</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Emergency</div>
                <div className="text-blue-100">24/7 Available</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our support team is ready to assist you with any questions or technical issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-secondary">
                Contact Support
              </a>
              <a href="/profile" className="btn-outline">
                My Account
              </a>
            </div>
          </div>
        </div>
      </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

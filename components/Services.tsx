'use client'

import { Check, Shield, Clock, Heart, Sparkles, Users } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Preventive Care',
      description: 'Regular checkups, cleanings, and education to maintain optimal oral health and catch issues early.',
      features: ['Comprehensive Exams', 'Professional Cleanings', 'Digital X-Rays', 'Oral Cancer Screening']
    },
    {
      icon: Heart,
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with treatments designed to enhance appearance while preserving natural structure.',
      features: ['Teeth Whitening', 'Porcelain Veneers', 'Composite Bonding', 'Smile Makeovers']
    },
    {
      icon: Shield,
      title: 'Restorative Dentistry',
      description: 'Repair and restore damaged teeth to full function and natural appearance with advanced techniques.',
      features: ['Dental Crowns', 'Bridges', 'Fillings', 'Root Canal Therapy']
    },
    {
      icon: Users,
      title: 'Family Dentistry',
      description: 'Comprehensive dental care for patients of all ages, from children to seniors, in one convenient location.',
      features: ['Pediatric Dentistry', 'Senior Care', 'Sports Mouthguards', 'TMJ Treatment']
    },
    {
      icon: Clock,
      title: 'Emergency Care',
      description: 'Prompt, compassionate treatment for dental emergencies to relieve pain and prevent complications.',
      features: ['Same-Day Appointments', 'Pain Relief', 'Trauma Care', 'After-Hours Support']
    },
    {
      icon: Sparkles,
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solution that looks, feels, and functions like natural teeth.',
      features: ['Single Implants', 'Implant-Supported Bridges', '3D Imaging', 'Bone Grafting']
    }
  ]

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Comprehensive Dental Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
            Complete care for your{' '}
            <span className="font-semibold text-primary-600">whole family</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            From routine cleanings to advanced restorative work, we offer a full range of dental services tailored to your unique needs. Our experienced team uses the latest technology to deliver exceptional results in a comfortable, welcoming environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-primary-600" />
                      </div>
                      <span className="text-sm text-gray-700 font-light">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-20 bg-primary-50 rounded-2xl p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
            Not sure which service you need?
          </h3>
          <p className="text-gray-600 font-light mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our team. We'll evaluate your oral health, discuss your concerns, and create a personalized treatment plan that's right for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors duration-200 shadow-sm">
              Schedule Consultation
            </button>
            <button className="px-8 py-4 bg-white text-gray-900 font-medium rounded-xl hover:bg-gray-50 transition-colors duration-200 shadow-sm">
              View All Services
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Award, Heart, Users, Clock } from 'lucide-react'

export default function About() {
  const [imageLoaded, setImageLoaded] = useState(false)

  const stats = [
    { icon: Users, value: '15,000+', label: 'Patients Served' },
    { icon: Clock, value: '25+', label: 'Years Experience' },
    { icon: Award, value: '100%', label: 'Patient Satisfaction' },
    { icon: Heart, value: '5-Star', label: 'Rated Practice' }
  ]

  const values = [
    {
      title: 'Compassionate Care',
      description: 'We understand dental anxiety and work to create a comfortable, stress-free environment for every patient.'
    },
    {
      title: 'Expert Team',
      description: 'Our experienced dentists and hygienists stay current with the latest techniques and technologies in dentistry.'
    },
    {
      title: 'Family-Focused',
      description: 'From children to seniors, we provide comprehensive dental care for every member of your family.'
    }
  ]

  return (
    <section id="about" className="relative py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block">
              <span className="text-sm font-semibold tracking-wide text-primary-600 uppercase">About Us</span>
            </div>
            
            <h2 className="mt-4 text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight">
              Your trusted partner in dental health
            </h2>
            
            <div className="mt-8 space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Since 1999, Laurel Oaks Dental Care has been serving the Houston community with comprehensive, 
                compassionate dental care. We believe that exceptional dentistry goes beyond just treating teeth—it's 
                about building lasting relationships with our patients and their families.
              </p>
              
              <p>
                Our practice combines state-of-the-art technology with a warm, welcoming atmosphere. Whether you're 
                coming in for a routine cleaning, cosmetic enhancement, or restorative procedure, you'll experience 
                the same level of care and attention to detail that has made us Houston's trusted dental partner.
              </p>
              
              <p>
                We understand that visiting the dentist can be stressful, which is why we've designed every aspect 
                of your experience to put you at ease. From our comfortable treatment rooms to our gentle, patient-centered 
                approach, we're here to make your dental care as pleasant and stress-free as possible.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 space-y-6">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-1.5 bg-primary-500 rounded-full group-hover:bg-accent-500 transition-colors duration-300" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
                    <p className="mt-1 text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <div className={`absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 transition-opacity duration-700 ${imageLoaded ? 'opacity-0' : 'opacity-100'}`} />
              <Image
                src="/images/about-main-background-1770696514663.png"
                alt="Laurel Oaks Dental Care team and modern office environment"
                fill
                className="object-cover transition-opacity duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                onLoad={() => setImageLoaded(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div 
                  key={index}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-50 text-primary-600 mb-4 group-hover:bg-primary-100 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-semibold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
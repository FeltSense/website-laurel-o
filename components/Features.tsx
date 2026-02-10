'use client'

import { Star, Users, MapPin, Smile, Sparkles, Heart } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Star,
      title: '4.9/5 Star Rating',
      description: 'Trusted by 149 satisfied patients who appreciate our gentle, personalized approach to dental care.',
    },
    {
      icon: Users,
      title: 'Experienced Professionals',
      description: 'Our skilled dental team brings years of expertise with a patient-centered philosophy that puts your comfort first.',
    },
    {
      icon: MapPin,
      title: 'Convenient Houston Location',
      description: 'Easy to find with flexible scheduling options, including early morning and evening appointments to fit your life.',
    },
    {
      icon: Smile,
      title: 'Comprehensive Services',
      description: 'From routine cleanings to cosmetic dentistry, we provide complete dental care under one roof.',
    },
    {
      icon: Sparkles,
      title: 'Modern Technology',
      description: 'State-of-the-art equipment and techniques ensure precise, comfortable treatments with optimal results.',
    },
    {
      icon: Heart,
      title: 'Family-Friendly Practice',
      description: 'Welcoming patients of all ages, from children to seniors, we make dental visits stress-free for the whole family.',
    },
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Why Choose <span className="font-normal">Laurel Oaks Dental Care</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            We believe everyone deserves a healthy, confident smile. Our practice combines advanced dentistry with genuine care to deliver exceptional experiences for every patient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-normal text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src="/images/services-main-feature-1770696510249.png"
              alt="Modern dental treatment room with comfortable patient chair"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-light text-gray-900">
              A <span className="font-normal">comfortable experience</span> from start to finish
            </h3>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              We understand that visiting the dentist can feel stressful. That's why we've designed every aspect of our practice to help you feel relaxed and cared for.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                </div>
                <p className="text-gray-700 font-light">
                  Calm, spa-like atmosphere designed to reduce anxiety
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                </div>
                <p className="text-gray-700 font-light">
                  Gentle techniques and sedation options available
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                </div>
                <p className="text-gray-700 font-light">
                  Clear communication so you always know what to expect
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
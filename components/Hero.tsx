'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Phone, ChevronRight } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      <div className="absolute inset-0 bg-white/40"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-4xl">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-slate-900 leading-tight mb-8">
              Comprehensive,{' '}
              <span className="font-normal text-primary-500">compassionate</span>{' '}
              dental care for the whole family
            </h1>
          </div>

          <div
            className={`transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-xl sm:text-2xl text-secondary-500 font-light leading-relaxed mb-12 max-w-3xl">
              Delivered by experienced professionals in a comfortable, modern setting in Houston, TX. 
              We're here to help you achieve and maintain your healthiest smile.
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <Link
              href="tel:+12818660822"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 text-white text-lg font-normal rounded-lg hover:bg-primary-600 transition-colors shadow-sm hover:shadow-md group"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now: +1 281-866-0822</span>
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-500 text-lg font-normal rounded-lg hover:bg-slate-50 transition-colors shadow-sm border border-slate-200 group"
            >
              <span>Learn More</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div
            className={`mt-16 pt-12 border-t border-slate-200 transform transition-all duration-1000 delay-600 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm text-secondary-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                <span>Family-Friendly Care</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                <span>Experienced Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                <span>Modern Facility</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
    </section>
  )
}
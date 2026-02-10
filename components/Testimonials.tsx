'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Dr. Martinez and her team made my root canal experience surprisingly comfortable. They took the time to explain everything and made sure I felt at ease throughout the procedure. I actually look forward to my dental visits now!",
      name: "Sarah Mitchell",
      role: "Patient since 2021",
      image: "/images/testimonial-testimonials-main-0-1770696502609.jpg",
      rating: 5
    },
    {
      quote: "As someone with severe dental anxiety, I avoided the dentist for years. The staff at Laurel Oaks changed everything for me. They're patient, understanding, and genuinely care about making you comfortable. Highly recommend!",
      name: "Michael Chen",
      role: "Patient since 2022",
      image: "/images/testimonial-testimonials-main-0-1770696503604.jpg",
      rating: 5
    },
    {
      quote: "We've been bringing our entire family here for three years. From our toddler's first checkup to my husband's crown, everyone receives exceptional care. The office is spotless, modern, and the team is wonderful with kids.",
      name: "Jennifer Rodriguez",
      role: "Family Patient",
      image: null,
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-lg text-secondary-500">
            Don't just take our word for it—hear from the families we've had the privilege to care for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 mb-8 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                {testimonial.image ? (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-secondary-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
import React from 'react'
import { Target, Lightbulb, Scale } from "lucide-react";

export default function HomeMissionVision() {
  return (
     <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/vision-mission.webp"
            alt="Vision and Mission"
          
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div className="space-y-10">
          
          {/* Vision */}
          <div className="border-l-4 border-red-600 pl-6">
            <h2 className="text-3xl font-semibold mb-2">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To be a transformative force that elevates lives, communities,
              and generations through excellence, impact, and innovation.
            </p>

            <a
              href="/vision"
              className="inline-block mt-3 text-red-600 font-medium hover:text-red-700 transition"
            >
              Read More →
            </a>
          </div>

          {/* Mission */}
          <div className="border-l-4 border-red-600 pl-6">
            <h2 className="text-3xl font-semibold mb-2">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To empower people with the resources, truth, and tools needed
              to live purposefully, thrive spiritually, and influence society
              for good.
            </p>

            <a
              href="/mission"
              className="inline-block mt-3 text-red-600 font-medium hover:text-red-700 transition"
            >
              Read More →
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}

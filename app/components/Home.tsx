import { Badge } from "@/components/ui/badge"
import React from "react"

export default function Home() {
  return (
    <>
      <section className="w-full min-h-screen bg-[#1e1e1e] text-white px-6 py-12 md:px-16 flex flex-col lg:flex-row lg:items-center lg:justify-between">

        {/* Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-left px-4 animate-sideInLeft">
          <Badge variant="default" className="text-green-400 text-lg font-semibold uppercase tracking-wide mb-2 justify-left">
            New Collection Available
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Bring Nature Into Your Home
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-xl">
            Discover our curated collection of premium indoor plants, carefully selected to thrive in your living space and purify your air.
          </p>
          <div className="flex gap-4 flex-wrap justify-left">
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md text-lg font-medium transition">
              Shop Plants
            </button>
            <button className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-md text-lg font-medium transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 mt-10 lg:mt-0 flex justify-center">
          <img
            src="/planttree/public/plant1.png"
            alt="Plants"
            className="w-full h-auto object-cover max-w-full rounded-lg shadow-lg"
          />
        </div>
      </section>
    </>

  )
}

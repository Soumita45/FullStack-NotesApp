import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left side - Content */}
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                            Your thoughts, <br />
                            <span className="text-blue-500">organized beautifully</span>
                        </h1>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            Capture ideas, create to-do lists, and keep track of everything that matters.
                            Simple, elegant, and powerful note-taking for everyone.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to={"/login"}>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-8 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                                    Get Started
                                </button>
                            </Link>
                           
                                <button className="bg-white hover:bg-gray-50 text-blue-500 border-2 border-blue-500 font-medium px-8 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                                    Learn More
                                </button>
                        </div>
                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 pt-8">
                            <div className="text-center p-4 bg-white rounded-lg border border-blue-100">
                                <div className="text-2xl font-bold text-blue-500">500K+</div>
                                <div className="text-sm text-gray-600 mt-1">Users</div>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg border border-blue-100">
                                <div className="text-2xl font-bold text-blue-500">1M+</div>
                                <div className="text-sm text-gray-600 mt-1">Notes Created</div>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg border border-blue-100">
                                <div className="text-2xl font-bold text-blue-500">99.9%</div>
                                <div className="text-sm text-gray-600 mt-1">Uptime</div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Image */}
                    <div className="relative">
                        <div className="relative rounded-xl overflow-hidden shadow-xl border border-blue-100">
                            {/* Placeholder image - you can replace with actual image */}
                            <div className="bg-gradient-to-br from-blue-100 to-blue-200 aspect-square flex items-center justify-center">

                                <img src="/images/notes.jpg" alt="Notes" />

                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-50"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-300 rounded-full blur-2xl opacity-50"></div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Hero

import React from 'react'
import Footer from '../compontes/Footer'
import Navbar from '../compontes/Navbar'
import Hero from '../section/Hero'
import Features from '../section/Features'

const Home = () => {
    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-white to-blue-50">
                <Navbar />
                <Hero />
                <Features />
                <Footer />
            </div>

        </div>
    )
}

export default Home

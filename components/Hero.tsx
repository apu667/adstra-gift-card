import React from 'react'

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center from-blue-50 to-indigo-100 px-6 py-24">

            <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center space-y-8">

                {/* Heading */}
                <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
                    Free $50 Gift Card Giveaway 🎁
                </h1>

                <p className="text-gray-600 text-lg md:text-xl">
                    Join our limited-time promotion and get a chance to receive a $50 gift card reward.
                    Simple steps. Fast process. Limited availability.
                </p>

                {/* Image */}
                <div className="flex justify-center">
                    <img
                        className="w-full max-w-md md:max-w-lg rounded-2xl shadow-lg object-contain"
                        src="https://freebiemom.com/wp-content/uploads/2025/11/Screenshot-2025-11-17-at-10.02.17-AM.png"
                        alt="Gift Card"
                    />
                </div>

                {/* Button */}
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105">
                    Claim Now
                </button>

                {/* Small Disclaimer */}
                <p className="text-sm text-gray-400 pt-4">
                    * This promotion is not affiliated with or endorsed by Amazon.
                </p>

            </div>

        </section>
    )
}

export default Hero

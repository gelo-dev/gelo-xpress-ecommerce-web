import Reveal from "../animations/revealAnimation"

export default function MissionVisionSection(){
    return(
        <section className="">
            <div className="max-w-7xl mx-auto  grid grid-cols-1 md:grid-cols-2 gap-4">
                <Reveal>
                    <div className="bg-orange-800 h-full rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            MISSION
                        </h2>
                        <p className="text-white text-base md:text-lg leading-relaxed">
                            To provide a seamless, reliable online shopping experience with a wide variety of quality products, fast delivery, and exceptional service worldwide.
                        </p>
                    </div>
                </Reveal>
                <Reveal delay={0.1}>
                    <div className="bg-blue-800 h-full rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            VISION
                        </h2>
                        <p className="text-white text-base md:text-lg leading-relaxed">
                           Our goal is to be the leading global e-commerce platform, offering convenience, wide selection, and prioritizing customer satisfaction above all else.
                        </p>
                    </div>
                </Reveal>
            </div>
        </section>

    )
}
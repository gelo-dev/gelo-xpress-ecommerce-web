import Reveal from "../animations/revealAnimation"

export default function AboutUsSection(){
    return(
        <section className="flex items-center">
            <div className="container mx-auto  ">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <Reveal delay={0.3}>
                        <div className="w-full aspect-[5/4]">
                            <img
                            src="https://res.cloudinary.com/dl1oaa2td/image/upload/v1771131666/warehouse1_kxnwff.jpg"
                            alt="GeloXpress Warehouse"
                            className="w-full h-full object-cover rounded-3xl shadow-xl"
                        />
                        </div>
                    </Reveal>

                    <div className="flex flex-col gap-6 text-center lg:text-left">
                        <h3 className="section-heading">
                            <Reveal>
                                <span className="relative inline-block">
                                    Welcome to
                                    <Reveal delay={0.1}>
                                        <span className="absolute left-0 -bottom-2 w-full h-2 bg-orange-300 -z-10"></span>
                                    </Reveal>
                                </span>{" "}
                            </Reveal>
                            <div className="flex justify-center lg:justify-start text-center lg:text-left">
                                <Reveal delay={0.2} >
                                    <span className="text-blue-800">Gelo</span>
                                </Reveal>
                                <Reveal delay={0.3}>
                                    <span className="text-orange-800">Xpress</span>
                                </Reveal>
                            </div>
                        </h3>
                        <Reveal delay={0.4}>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                Your one-stop online shop for everything you need from daily
                                essentials and gadgets to trendy fashion and lifestyle products.
                            </p>
                        </Reveal>
                        <Reveal delay={0.5}>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                At GeloXpress, we believe shopping should be fast, simple, and enjoyable.
                                Discover products across multiple categories and shop with confidence.
                            </p>

                        </Reveal>
                        <Reveal delay={0.6}>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                Whether practical or special, GeloXpress delivers convenience,
                                variety, and reliability all in one place.
                            </p>
                        </Reveal>

                        <div>
                            <Reveal delay={0.7}>
                                <a className="primary-button" href="#contact">Contact us</a>
                            </Reveal>

                        </div>
                    </div>

                </div>
            </div>
        </section>

    )
}
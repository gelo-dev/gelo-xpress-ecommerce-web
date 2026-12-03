import { cloudImage } from '../utils/cloudImage'
import { useState } from "react"

const slides = [
        {
            imageUrl: "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770614869/32d444b0-8e9b-486d-a901-60972c92943b_u8dhvd.png",
            bigText:"Smart Living. Simplified",
            longText:"Our modern smartwatch combines sleek design with powerful features to keep you connected and in control. Track your health, manage your day, and stay ahead — all from your wrist."

        },
        {
            imageUrl: "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770614561/Man_sfu2vb.png",
            bigText:"Wear the Season.",
            longText:"Designed with lightweight, breathable fabric, our summer shirts keep you cool and effortlessly stylish all day long. Made for couples who love comfort and connection, this collection lets you create memories in style."

        },
        
        {
            imageUrl: "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770616047/leathershoes_rnrtcb.png",
            bigText:"Details That Define You",
            longText:"Crafted from premium materials, our classic shoes and leather belts bring timeless elegance to any outfit. Every detail is designed to elevate your confidence and complete your look with sophistication."

        },
        
    ]

export default function HomeSection() {
    const [slideIndex, setSlideIndex] = useState(0)
    const slide = slides[slideIndex]

    return (
        <section id="home" className="hero" aria-label="Featured collections">
            <img className="hero-image" src={cloudImage(slide.imageUrl, 1200)}
                srcSet={[480, 800, 1200, 1600].map((width) => `${cloudImage(slide.imageUrl, width)} ${width}w`).join(', ')}
                sizes="(min-width: 80rem) 76rem, 100vw" alt="" fetchPriority={slideIndex === 0 ? "high" : "auto"} />
            <div className="hero-content">
                <h1>{slide.bigText}</h1>
                <p>{slide.longText}</p>
                <a className="primary-button" href="#shop">Shop now</a>
                <div className="hero-controls" aria-label="Choose a featured collection">
                    {slides.map((item, index) => (
                        <button key={item.bigText} type="button" aria-label={item.bigText}
                            aria-pressed={slideIndex === index} onClick={() => setSlideIndex(index)} />
                    ))}
                </div>
            </div>
        </section>
    )
}

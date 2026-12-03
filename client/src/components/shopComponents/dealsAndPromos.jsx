import { cloudImage } from '../../utils/cloudImage'
const slides =[
    {
        bigText: "Trending Now",
        image:"https://res.cloudinary.com/dl1oaa2td/image/upload/v1771015372/Trending_zltjt4.png"
    },
    {
        bigText: "New Arrival",
        image:"https://res.cloudinary.com/dl1oaa2td/image/upload/v1771015369/NewArrival_d1ddmo.png"
    },
    {
        bigText: "Best sellers",
        image:"https://res.cloudinary.com/dl1oaa2td/image/upload/v1771015370/BestSeller_rzym8p.png"
    },
]

export default function DealsAndPromoSection() {
    return (
        <ul id="promotions" className="promo-grid">
            {slides.map(({ bigText, image }) => (
                <li key={bigText}>
                    <img src={cloudImage(image, 640)} alt="" loading="lazy" />
                    <h3>{bigText}</h3>
                </li>
            ))}
        </ul>
    )
}

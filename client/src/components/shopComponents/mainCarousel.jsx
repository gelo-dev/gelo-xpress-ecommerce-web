import { cloudImage } from '../../utils/cloudImage'
import { useRef } from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid"

const categoryImages = [
    {
      name: "Electronics & Gadgets",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770612345/Electronics_Gadgets_gviwfj.png",
    },
    {
      name: "Home & Living",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770612703/Home_Living_ellq0j.png",
    },
    {
      name: "Fashion & Apparel",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770612774/Fashion_Apparel_bbtlqb.png",
    },
    {
      name: "Toys & Kids",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770613044/Toys_Kids_f8gr7h.png",
    },
    {
      name: "Sports & Outdoors",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770613193/Sports_Outdoors_uciqi7.png",
    },
    {
      name: "Beauty & Personal Care",
      image:
        "https://res.cloudinary.com/dl1oaa2td/image/upload/v1770613257/Beauty_Personal_Care_bne4j1.png",
    },
  ];

export default function MainCarouselSection() {
  const track = useRef(null)

  function scroll(direction) {
    const carousel = track.current
    carousel.scrollBy({ left: carousel.clientWidth * direction })
  }

  return (
    <section id="categories" aria-label="Product categories">
      <div className="carousel-controls">
        <button type="button" aria-label="Previous categories" onClick={() => scroll(-1)}>
          <ChevronLeftIcon className="size-5" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next categories" onClick={() => scroll(1)}>
          <ChevronRightIcon className="size-5" aria-hidden="true" />
        </button>
      </div>
      <ul ref={track} className="category-track" aria-label="Browse categories" tabIndex={0}>
        {categoryImages.map(({ name, image }) => (
          <li key={name}>
            <img src={cloudImage(image, 480)} alt="" loading="lazy" />
            <h3>{name}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}

import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

import phoneImage from "../../assets/images/phone.webp";
import mobileImage from "../../assets/images/mobile.webp";
import ac from "../../assets/images/ac.webp";
import perfume from "../../assets/images/perfume.webp";

const ImageSlider = () => {
  const sliderImages = [phoneImage, mobileImage, ac, perfume];

  const items = sliderImages.map((image, index) => (
    <div
      key={index}
      className="w-full h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px]"
    >
      <img
        src={image}
        alt={`slide-${index}`}
        className="w-full h-full object-cover"
      />
    </div>
  ));

  return (
    <div className="w-full overflow-hidden rounded-xl">
      <AliceCarousel
        mouseTracking
        items={items}
        autoPlay={true}
        autoPlayInterval={3000}
        infinite={true}
        disableButtonsControls={true}
        disableDotsControls={false}
      />
    </div>
  );
};

export default ImageSlider;

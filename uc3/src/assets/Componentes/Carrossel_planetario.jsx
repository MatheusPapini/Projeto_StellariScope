import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// documentação do carrossel: https://react-slick.neostack.com/docs/get-started

export default function SimpleSlider({ quant, arrayImg = [] }) {
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <Slider {...settings}>
      {arrayImg.slice(0, quant).map((item, index) => (
        <div key={index}>
          <img src={item} alt={`Slide ${index + 1}`} style={{ width: "100%" }} />
        </div>
      ))}
    </Slider>
  );
}

"use client";
import { sliderProps } from "@/utility/sliderProps";
import { testimonialData } from "@/utility/testimonials";
import { Component } from "react";
import Slider from "react-slick";

export default class TestimonialSlider extends Component {
  constructor(props) {
    super(props);
    this.next = this.next.bind(this);
    this.previous = this.previous.bind(this);
  }
  next() {
    this.slider.slickNext();
  }
  previous() {
    this.slider.slickPrev();
  }
  render() {
    return (
      <div className="nicolas_sm_section">
        <div className="nicolas_sm_testimonials">
          <div className="container">
            <div className="nicolas_sm_main_title">
              <div className="left">
                <span>
                  {this.props.sectionNumber} // {this.props.title}
                </span>
              </div>
              <div className="center">
                <p>
                  Happy customers give impactful and positive feedback
                  on my services, customer supports &amp; etc.
                </p>
              </div>
              <div className="right">
                <div className="prev_next">
                  <a
                    className="prev "
                    href="#"
                    aria-label="Previous testimonial"
                    onClick={(e) => {
                      e.preventDefault();
                      this.previous();
                    }}
                  >
                    <img className="sm_svg" src="img/svg/arrow.svg" alt="" />
                  </a>
                  <a
                    className="next "
                    href="#"
                    aria-label="Next testimonial"
                    onClick={(e) => {
                      e.preventDefault();
                      this.next();
                    }}
                  >
                    <img className="sm_svg" src="img/svg/arrow.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
            <div className="testimonials_in">
              <Slider
                ref={(c) => (this.slider = c)}
                {...sliderProps.testimonial}
                className=""
              >


                {testimonialData.map((item) =>(
                  <div key={item.id}>
                    <div className="list_inner">
                      <div className="details">
                        <img className="sm_svg" src="img/svg/quote.svg" alt="" />
                        <p>
                        {item.content}
                        </p>
                      </div>
                      <div className="info">
                        <div className="image">
                          <img src="img/testimonials/people.png" alt="" />
                        </div>
                        <div className="job">
                          <h3>{item.name}</h3>
                          <span>{item.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  )    
                )}
                
                
              </Slider>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

TestimonialSlider.defaultProps = {
  title: "Satisfied clients",
  sectionNumber: "05",
};

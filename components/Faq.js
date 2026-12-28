"use client";
import Local from "@/components/Local";
import { useState } from "react";

import { faqData } from "@/utility/faqData";

const Faq = ({ limit = 10, data = faqData }) => {
  const [active, setActive] = useState(1);
  const onClick = (value) => setActive(active == value ? null : value);
  return (
    <div className="accordion_wrap ready">
      {data.map(
        (item) =>
          item.id <= limit && (
            <div
              className={`accordion ${active === item.id ? "active" : ""}`}
              key={item.id}
            >
              <div
                className="accordion_header"
                onClick={() => onClick(item.id)}
              >
                <div className="title">
                  <h3>{item.title}</h3>
                </div>
                <div className="arrow">
                  <img
                    className="sm_svg"
                    src="img/svg/down_arrow.svg"
                    alt=""
                  />
                </div>
              </div>
              <div
                className="accordion_content"
                style={{ display: active == item.id ? "block" : "none" }}
              >
                <p><Local>{item.content}</Local></p>
              </div>
            </div>
          )
      )}
    </div>
  );
};
export default Faq;

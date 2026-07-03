import { useState } from "react";
import "./style/faqs.css";

import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FAQCard = ({ question, answer }) => {
  const [questionCardOpen, setQuestionCardOpen] = useState(false);

  return (
    <article 
      onClick={() => setQuestionCardOpen(!questionCardOpen)}
      className="card">
      <h3 className="question">{question}</h3>

      <p className={`answer ${questionCardOpen ? "" : "hidden"}`}>
        {answer}
      </p>

      <span onClick={() => setQuestionCardOpen(!questionCardOpen)}>
        {questionCardOpen ? (
          <FaChevronUp className="icon" />
        ) : (
          <FaChevronDown className="icon" />
        )}
      </span>
    </article>
  );
};

export default FAQCard;
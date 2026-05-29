"use client";
import React, { useState } from "react";

const FAQAccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-sm mb-3 overflow-hidden font-[Nunito_Sans]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-[#f5f7f2]"
      >
        <span className="text-[#0d1117] font-semibold text-sm md:text-base pr-4 leading-snug">
          {question}
        </span>
        <span className="text-[#3b528c] text-xl flex-shrink-0 font-light leading-none">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-2 bg-white border-t border-gray-100">
          <p className="text-[#555555] text-sm md:text-base leading-relaxed font-normal">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default FAQAccordionItem;
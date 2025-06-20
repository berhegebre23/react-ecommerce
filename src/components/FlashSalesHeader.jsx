import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { CountdownTimer } from "./CountdownTimer";

export const FlashSalesHeader = ({
  title = "Flash Sales",
  subtitle = "Today’s",
  showCountdown = true,
  onPrev,
  onNext,
  showNavigation = true,
}) => {
  return (
    <div className="flex h-full justify-between gap-4 w-full flex-[1] items-stretch">
      <div className="flex flex-col gap-2 flex-1 justify-between">
        {subtitle && (
          <div className="flex items-center gap-2">
            <div className="w-5 h-7 bg-[#DB4444] rounded-sm" />
            <p className="text-base font-semibold">{subtitle}</p>
          </div>
        )}

        <h2 className="text-3xl sm:text-xl md:text-4xl font-medium">{title}</h2>
      </div>

      {showCountdown && (
        <div className="hidden md:flex flex-1 gap-2 text-center justify-items-end">
          <CountdownTimer targetDate="2026-06-31T23:59:59" />
        </div>
      )}

      {showNavigation && (
        <div className="flex flex-[1] md:flex-[2]  ml-4 justify-end">
          <div className="flex">
            <button
              aria-label="Previous"
              onClick={onPrev}
              className=" flex justify-center m-auto p-3  bg-gray-100 rounded-full hover:bg-gray-200 transition "
            >
              <FaArrowLeft size={15} />
            </button>

            <span className="w-2" />

            <button
              onClick={onNext}
              aria-label="Next"
              className=" flex justify-center m-auto p-3 bg-gray-100  rounded-full hover:bg-gray-200 transition "
            >
              <FaArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

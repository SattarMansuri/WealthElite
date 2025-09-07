"use client";
import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";

const ClientChart = () => {
  const chartRef = useRef();

  const downloadPDF = async () => {
    const canvas = await html2canvas(chartRef.current, {
      scale: 2,     
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.text("Client Report", 15, 15);
    pdf.addImage(imgData, "PNG", 10, 25, 190, 150);
    pdf.save("client-report.pdf");
  };

  return (
    <div className="md:p-4 p-2 border rounded-lg shadow-md lg:w-1/3 w-full max-w-[672px]  dark:border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold dark:text-gray-200">CLIENTS</h2>
        <button
          onClick={downloadPDF}
          className="border-[1px] text-sm p-1 rounded-md text-red-600 order-red-500 cursor-pointer"
        >
        Download Report
        </button>
      </div>
      <div ref={chartRef}>
        {/* Bubbles */}
        <div className="relative flex justify-center items-center h-[300px]">
          <div className="absolute lg:left-10 left-0 top-44 w-28 h-28 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl font-bold opacity-90 z-10">
            3824
          </div>
          <div className="absolute lg:left-24 left-10 top-16 w-52 h-52 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl font-bold opacity-90">
            541
          </div>
          <div className="absolute lg:left-24 left-10 top-8 w-24 h-24 bg-orange-400 rounded-full flex items-center justify-center text-white text-lg font-bold opacity-90">
            60
          </div>
          <div className="absolute lg:left-44 left-40 top-60 w-14 h-14 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold opacity-90">
            2
          </div>
        </div>

        <div className="flex justify-center md:gap-6 gap-3 mt-3 md:text-sm text-xs dark:text-gray-200">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-green-600"></span> Online
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-orange-400"></span> New
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-red-600"></span> Active
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-red-500"></span> Inactive
          </div>
        </div>
      </div>
    </div>
  );
}


export default ClientChart
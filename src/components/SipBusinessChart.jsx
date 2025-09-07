"use client";
import React, { useRef } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
  CartesianGrid,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";

const data = [
  { name: "Mar", bar: 1.6, line: 120 },
  { name: "Apr", bar: 1.6, line: 95 },
  { name: "May", bar: 1.6, line: 95 },
  { name: "Jun", bar: 1.6, line: 95 },
];

const SipBusinessChart = () => {
  const chartRef = useRef();

  const downloadPDF = async () => {
    const canvas = await html2canvas(chartRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.text("SIP Business Report", 15, 15);
    pdf.addImage(imgData, "PNG", 10, 25, 190, 120);
    pdf.save("sip-business-report.pdf");
  };

  return (
    <div className="md:p-4 p-2 border rounded-lg shadow-md lg:w-1/3 w-full max-w-2xl mx-auto lg:min-h-[411px] dark:border-gray-100"> 
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-sm font-semibold dark:text-gray-100">SIP BUSINESS CHART</h2>
        <button
          onClick={downloadPDF}
          className="border px-3 py-1 rounded-md text-red-600 border-red-500 hover:bg-red-50 text-xs"
        >
          View Report
        </button>
      </div>
      <div ref={chartRef} className="w-full h-[220px] sm:h-[260px] md:h-[300px] dark:text-gray-100">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis
              yAxisId="left"
              orientation="left"
              domain={[0, 2.4]}
              ticks={[0, 0.8, 1.6, 2.4]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[90, 120]}
              ticks={[90, 100, 110, 120]}
            />

            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="bar" barSize={10} fill="#1e3a8a" />

            <Line
              yAxisId="right"
              type="monotone"
              dataKey="line"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SipBusinessChart;

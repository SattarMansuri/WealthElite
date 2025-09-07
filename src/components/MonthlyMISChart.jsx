"use client";
import React, { useRef } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";

const data = [
  { name: "Mar", red: 0.25, green: 0.20, blue: -0.05 },
  { name: "Apr", red: 0.20, green: 0.10, blue: 0.10 },
  { name: "May", red: 0.15, green: 0.40, blue: 0.35 },
  { name: "Jun", red: 0.10, green: 0.25, blue: 0.05 },
];
const MonthlyMISChart = () => {
  const chartRef = useRef();

  const downloadPDF = async () => {
    const canvas = await html2canvas(chartRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.text("Monthly MIS Report", 15, 15);
    pdf.addImage(imgData, "PNG", 10, 25, 190, 120);
    pdf.save("monthly-mis-report.pdf");
  };

  return (
    <div className="p-4 border rounded-lg shadow-md lg:w-1/3 w-full max-w-2xl mx-auto lg:min-h-[411px] dark:border-gray-200 dark:text-gray-100">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-sm font-semibold dark:text-gray-200">MONTHLY MIS</h2>
        <button
          onClick={downloadPDF}
          className="border px-3 py-1 rounded-md text-red-600 border-red-500 hover:bg-red-50 text-xs"
        >
          View Report
        </button>
      </div>
      <div ref={chartRef} className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis
              domain={[-0.2, 0.6]}
              ticks={[-0.2, 0.0, 0.2, 0.4, 0.6]}
              tickFormatter={(v) => `${v.toFixed(2)} Cr`}
            />
            <Tooltip formatter={(v) => `${v.toFixed(2)} Cr`} />
            <defs>
              <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="red"
              stroke="#ef4444"
              strokeWidth={2}
              fill="url(#redGradient)"
            />
            <Area
              type="monotone"
              dataKey="green"
              stroke="#22c55e"
              strokeWidth={2}
              fill="url(#greenGradient)"
            />
            <Area
              type="monotone"
              dataKey="blue"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#blueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyMISChart
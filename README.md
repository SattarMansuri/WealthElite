# Financial Dashboard - Next.js

A responsive financial dashboard built with **Next.js 14**, **Tailwind CSS**, and **React Charts**. Supports **PDF download**, **dark mode**, and can be converted to **Android/iOS apps using Capacitor**.

---

## Features

- **Top Navigation Bar** with menu items and icons:  
  CRM, Utilities, Insurance, Assets, Mutual, Research, Transact Online, Goal GPS, Financial Planning, Wealth Report, Other.
- **Main Cards:**  
  - **AUM:** Value, MoM % change, "View Report" button  
  - **SIP:** Value, MoM % change, "View Report" button
- **Time Range Filter Bar:** 3 Days, 7 Days, 10 Days, 30 Days
- **Stat Cards:** Purchases, Redemptions, Rejected Transactions, SIP Rejections, New SIP
- **Charts/Sections:**  
  - Clients bubble chart  
  - SIP Business bar + line chart  
  - Monthly MIS multi-line chart
- **PDF Export:** Download dashboard stats as PDF
- **Responsive Design:** Works on mobile, tablet, desktop
- **Dark Mode** support

---

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** for styling
- **React Chart library** (Chart.js / Recharts)
- **jsPDF & html2canvas** for PDF export
- **Capacitor** for mobile app conversion

---

## Setup Instructions

```bash
git clone <your-repo-url>
cd financial-dashboard
npm install
npm run dev

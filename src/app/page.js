import Aumcard from "../components/Aumcard";
import { FaHandHoldingMedical } from "react-icons/fa";
import { FaBox } from "react-icons/fa";
import { TbChartDots } from "react-icons/tb";
import { PiHandArrowDownBold } from "react-icons/pi";
import { ImStatsDots } from "react-icons/im";
import ClientChart from "@/components/ClientChart";
import SipBusinessChart from "@/components/SipBusinessChart";
import MonthlyMISChart from "@/components/MonthlyMISChart";
import DarkModeToggle from "@/components/DarkModeToggle";


const iconLogos = [
  { id: 1, name: "Purchases", Icon: FaHandHoldingMedical },
  { id: 2, name: "Redemptions", Icon: FaBox },
  { id: 3, name: "Rej. Transactions", Icon: TbChartDots },
  { id: 4, name: "SIP Rejections", Icon: PiHandArrowDownBold },
  { id: 5, name: "New SIP", Icon: ImStatsDots }
]

const investedCurr = [
  {id: 1, amount: 'AUM 12.19', rupees: 'Cr', percent: '0.77'},
  {id: 2, amount: 'SIP 1.39', rupees: 'Lakh', percent: '0'}
]

export default function Home() {
  return (
  <main className="lg:px-10 md:px-8 px-4 dark:bg-dark py-10">
    <section className="flex justify-end py-2">
     <DarkModeToggle />
    </section>
    <section className="flex md:flex-row flex-col gap-2 items-center my-10">
    {
      investedCurr.map(({id, amount, rupees, percent})=>(
        <Aumcard key={id} amount={amount} rupees={rupees}  percent={percent} />
      ))
    }
    </section>
    <section className="flex gap-5 justify-between flex-wrap mb-10">
     {
      iconLogos.map(({id, Icon, name})=>(
         <div key={id} className="flex gap-2 items-center">
        <Icon className="text-6xl dark:text-gray-100" />
        <div className="flex flex-col gap-1.5">
        <div className="flex gap-2">
          <span className="text-2xl dark:text-gray-200 ">0</span>
          <span className="text-xl dark:text-gray-200 ">{name}</span>
        </div>
        <span className="dark:text-gray-200">
          0.00 INR
        </span>
        </div>
        
      </div>
      ))
     }
    </section>
    <section className="flex lg:justify-between justify-center items-center lg:items-start gap-5 lg:flex-row flex-col dark:bg-dark">
     <ClientChart />
     <SipBusinessChart />
     <MonthlyMISChart />
    </section>
  </main>
  );
}

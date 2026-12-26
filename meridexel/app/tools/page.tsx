import Tools from "./Tools";
import {Ad} from "@/components/ui";
import {meta} from "@/lib/posts";
export const metadata=meta("Free Tools: Mobile Money Fees, PAYE and Converter","Tanzania mobile money fee, salary and currency calculators.","/tools");
export default function Page(){return <><h1 className="mb-6 text-4xl font-black">Free tools</h1><Tools/><Ad label="Below tools" size="h-[250px]"/></>}

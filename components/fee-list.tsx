import type { Fee } from "@/lib/fee";
import { price } from "@/lib/format";
import { Pairs } from "./pairs";

export const FeeList = ({ title, fees }: { title: string; fees: Fee[] }) => <Pairs strong title={title} pairs={fees.map((f) => [f.what, price(f.cents)])} />;

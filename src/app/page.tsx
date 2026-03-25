import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Basic | Calculator App",
  description: "Basic Calculator App",
};

const page = () => {
  return (
    <section className="grid h-[80dvh] place-items-center">
      <Card className="w-lg">
        <CardHeader>
          <CardTitle className="grid place-items-center text-2xl">
            Basic Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>Basic Calculator</CardContent>
      </Card>
    </section>
  );
};

export default page;

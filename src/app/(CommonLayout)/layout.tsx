import Navbar from "@/components/Shared/Navbar";
import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {/* <h2>This is footer</h2> */}
    </>
  );
};

export default layout;

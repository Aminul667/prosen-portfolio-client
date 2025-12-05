import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <h2>This is navbar</h2>
      <main>{children}</main>
      <h2>This is footer</h2>
    </>
  );
};

export default layout;

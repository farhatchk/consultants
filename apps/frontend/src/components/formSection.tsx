import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [toggleDisplay, setToggleDisplay] = useState(false);
  return (
    <section>
      <div
        onClick={() => setToggleDisplay((prev) => !prev)}
        className="cursor-pointer flex-1 flex items-center justify-between mb-6"
      >
        <h2 className="text-lg font-semibold font-inter ">{title}</h2>
        <div>{!toggleDisplay ? <ChevronRight /> : <ChevronDown />}</div>
      </div>
      <div className={`${toggleDisplay ? "block" : "hidden"}`}>{children}</div>
    </section>
  );
}

export default FormSection;

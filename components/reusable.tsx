import React from "react";

export const WhiteTitle = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <span className="max-w-5xl font-serif text-6xl font-medium leading-tight md:text-8xl">
      {children}
    </span>
  );
};


export const BlueTitle = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={`bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
};




export const SectionLabel = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={`bg-gradient-to-r inline-flex items-center gap-2 font-semibold text-sm tracking-[0.14em] from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent ${className}`}
    >
      <span className="w-4 h-px bg-blue-400"/>
      {children}
      <span className="w-4 h-px bg-blue-400"/>
      
    </p>
  );
};



export const SectionHeading=({
  white,
  blue,
}:{
  white:string;
  blue:string;
})=>{
  return (
    <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
      <WhiteTitle>
        {white}
      </WhiteTitle>
      <br/>
      <BlueTitle>
        {blue}
      </BlueTitle>
    </h2>
  )
}
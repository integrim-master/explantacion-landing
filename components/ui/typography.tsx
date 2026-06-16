import { HeadingProps } from "@heroui/react";


  export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
    <p className="text-brand text-[10px] tracking-[0.4em] uppercase mb-5">
      — {children}
    </p>
  );




export const Heading = ({ as = "h2", children, className = "", id }: { as?: "h1" | "h2" | "h3" | "h4", children: React.ReactNode, className?: string, id?: string }) => {
  const baseStyles = "font-sans leading-[0.9] text-foreground";
  
  const variants = {
    h1: "text-[clamp(3.5rem,5vw,6rem)] font-extrabold",
    h2: "text-[clamp(2.2rem,5vw,5rem)] font-extrabold",
    h3: "text-[clamp(1.8rem,3vw,3rem)] font-extrabold",
    h4: "text-lg uppercase tracking-widest text-brand",
  };


  const Component = as;

  return (
    <Component id={id} className={`${baseStyles} ${variants[as]} ${className}`}>
      {children}
    </Component>
  );
};



export const BodyText = ({ 
  children, 
  className = "", 
  variant = "default" 
}: { 
  children: React.ReactNode, 
  className?: string,
  variant?: "default" | "muted" | "procedure" 
}) => {
  const variants = {
    default: "text-foreground/80 text-xl",
    muted: "text-foreground/50",
    procedure: "text-foreground/60 text-base leading-relaxed" // Tu estilo BRAL
  };

  return (
    <p className={`${variants[variant]} ${className}`}>
      {children}
    </p>
  );
};
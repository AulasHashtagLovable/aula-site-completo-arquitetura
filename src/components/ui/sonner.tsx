import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast bg-paper text-ink border border-ink rounded-none font-sans text-sm shadow-none",
          description: "text-stone",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };

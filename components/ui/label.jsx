import { cn } from "cn";

function Label({ className, ...props }) {
  return (
    <label
      className={cn("text-sm leading-none font-medium text-foreground", className)}
      data-slot="label"
      {...props}
    />
  );
}

export { Label };

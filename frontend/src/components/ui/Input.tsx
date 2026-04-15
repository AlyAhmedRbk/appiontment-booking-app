import { cn } from '../../utils/cn'

export default function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full bg-input/50 border border-border focus:border-primary/50 " +
        "focus:ring-4 focus:ring-primary/10 rounded-2xl px-5 py-4 text-foreground " +
        "placeholder:text-muted-foreground outline-none transition-all duration-200",
        className
      )}
      {...props}
    />
  )
}
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";
import { forwardRef, InputHTMLAttributes, ReactNode } from "react";

type InputProps = {
    children?: ReactNode;
    className?: string;
    delay?: number;
    hidden?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

export const InputWithBlur = forwardRef<HTMLInputElement, InputProps>(
    ({ children, className, delay, hidden = false, ...props }, ref) => {
        return (
            <label className="relative h-full w-full" hidden={hidden}>
                <BlurFade direction="right" delay={delay}>
                    <input
                        ref={ref}
                        className={cn(
                            "peer w-full rounded-xl border-none bg-neutral-900 p-4 text-sm ring-white outline-none focus:ring",
                            className,
                        )}
                        placeholder=" "
                        {...props}
                    />
                    <span className="pointer-events-none absolute top-4 left-1.5 cursor-text px-2.5 text-sm text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-top-5 peer-not-placeholder-shown:-left-1 peer-not-placeholder-shown:text-xs peer-placeholder-shown:top-4 peer-placeholder-shown:left-1.5 peer-placeholder-shown:text-sm peer-focus:-top-5 peer-focus:-left-1 peer-focus:text-xs">
                        {children}
                    </span>
                </BlurFade>
            </label>
        );
    },
);

InputWithBlur.displayName = "InputWithBlur";

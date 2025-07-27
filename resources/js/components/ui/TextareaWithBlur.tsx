import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";
import { forwardRef, ReactNode, TextareaHTMLAttributes } from "react";

type TextAreaProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextareaWithBlur = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    ({ children, className, delay, ...props }, ref) => {
        return (
            <label className="relative flex">
                <BlurFade direction="right" delay={0.1 * 4} className="w-full">
                    <textarea
                        ref={ref}
                        className={cn(
                            "peer min-h-40 w-full rounded-xl border-none bg-neutral-900 p-4 text-sm ring-white outline-none focus:ring",
                            className,
                        )}
                        placeholder=" "
                        {...props}
                    />
                    <span className="pointer-events-none absolute top-4.5 left-1.5 cursor-text px-2.5 text-sm text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-top-5 peer-not-placeholder-shown:-left-1 peer-not-placeholder-shown:text-xs peer-placeholder-shown:top-4.5 peer-placeholder-shown:left-1.5 peer-placeholder-shown:text-sm peer-focus:-top-5 peer-focus:-left-1 peer-focus:text-xs">
                        {children}
                    </span>
                </BlurFade>
            </label>
        );
    },
);

TextareaWithBlur.displayName = "TextareaWithBlur";

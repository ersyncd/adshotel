import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";

type LinkProps = React.ComponentProps<typeof Link>;

interface NavLinkProps
    extends Omit<LinkProps, "href" | "className" | "children"> {
    children: React.ReactNode;
    href?: string;
    className?: string;
    active?: boolean;
}

export default function NavLink({
    children,
    href = "",
    className = "",
    active: isActiveProp,
    ...props
}: NavLinkProps) {
    const { url } = usePage();
    const active = isActiveProp ?? url === href;

    return (
        <Link
            href={href}
            className={cn(
                "",
                active
                    ? "border-blue border-b-2 p-1 font-semibold"
                    : "border-none outline-none hover:text-neutral-400",
                className,
            )}
            {...props}
        >
            {children}
        </Link>
    );
}

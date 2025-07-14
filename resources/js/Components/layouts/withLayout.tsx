import React from "react";

export function withLayout<P>(
    Component: React.ComponentType<P>,
    Layout: (page: React.ReactNode) => React.ReactNode,
): React.ComponentType<P> {
    (Component as unknown as { layout?: typeof Layout }).layout = Layout;
    return Component;
}

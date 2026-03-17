/* !
 * (c) Copyright 2025 Palantir Technologies Inc. All rights reserved.
 */

import classNames from "classnames";
import { Children, cloneElement, forwardRef, isValidElement } from "react";

/**
 * Slot component.
 */
export const Slot = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }>(
    function Slot({ children, ...props }, ref) {
        if (isValidElement(children)) {
            const childProps = children.props as Record<string, any>;
            const typedChildren = children as React.ReactElement<Record<string, any>>;
            return cloneElement(typedChildren, {
                ...props,
                ...childProps,
                className: classNames(props.className, childProps.className),
                ref,
                style: {
                    ...props.style,
                    ...childProps.style,
                },
            });
        }
        if (Children.count(children) > 1) {
            throw new TypeError("Only single element child is allowed in Slot");
        }
        return null;
    },
);

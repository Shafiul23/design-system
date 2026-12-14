import {
  autoUpdate,
  flip,
  offset,
  shift,
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useClick,
  useRole,
  useInteractions,
  FloatingFocusManager,
  FloatingPortal,
  safePolygon,
  useMergeRefs,
  type Placement,
} from "@floating-ui/react";
import {
  cloneElement,
  useState,
  type ReactElement,
  type ReactNode,
  type ComponentPropsWithRef,
} from "react";
type Trigger = ReactElement<ComponentPropsWithRef<"button">>;
type Base = { children: Trigger; placement?: Placement };
export function Tooltip({
  children,
  content,
  placement = "top",
  delay = 350,
}: Base & { content: string; delay?: number }) {
  return (
    <Overlay trigger={children} placement={placement} delay={delay}>
      {content}
    </Overlay>
  );
}
export function Popover({
  trigger,
  label,
  children,
  placement = "bottom",
}: {
  trigger: Trigger;
  label: string;
  children: ReactNode;
  placement?: Placement;
}) {
  return (
    <Overlay trigger={trigger} label={label} placement={placement}>
      {children}
    </Overlay>
  );
}
function Overlay({
  trigger,
  children,
  label,
  placement,
  delay,
}: {
  trigger: Trigger;
  children: ReactNode;
  label?: string;
  placement: Placement;
  delay?: number;
}) {
  const tip = label === undefined;
  const [open, onOpenChange] = useState(false);
  const { refs, context, floatingStyles } = useFloating({
    open,
    onOpenChange,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip({ padding: 10 }), shift({ padding: 10 })],
  });
  const hover = useHover(context, {
    enabled: tip,
    mouseOnly: true,
    delay: { open: delay },
    handleClose: safePolygon(),
  });
  const focus = useFocus(context, { enabled: tip });
  const click = useClick(context, { enabled: !tip });
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: tip ? "tooltip" : "dialog" });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    click,
    dismiss,
    role,
  ]);
  const ref = useMergeRefs([refs.setReference, trigger.props.ref]);
  const props = getReferenceProps(trigger.props);
  const description = [
    trigger.props["aria-describedby"],
    props["aria-describedby"],
  ].filter(Boolean);
  const panel = (
    <div
      ref={refs.setFloating}
      style={floatingStyles}
      className={tip ? "sm-tip" : "sm-popover"}
      data-theme={
        refs.domReference.current
          ?.closest("[data-theme]")
          ?.getAttribute("data-theme") ?? undefined
      }
      {...getFloatingProps({ "aria-label": label })}
    >
      {children}
    </div>
  );
  return (
    <>
      {cloneElement(trigger, {
        ...props,
        ref,
        "aria-describedby":
          Array.from(new Set(description)).join(" ") || undefined,
      })}
      {open && (
        <FloatingPortal>
          {tip ? (
            panel
          ) : (
            <FloatingFocusManager context={context} modal={false}>
              {panel}
            </FloatingFocusManager>
          )}
        </FloatingPortal>
      )}
    </>
  );
}

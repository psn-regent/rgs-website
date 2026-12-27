import { Plus } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  label: ReactNode;
  children: ReactNode;
  className?: string;
  initialOpen?: boolean;
};

export function AccordionItem({
  label,
  children,
  className,
  initialOpen,
}: Props) {
  return (
    <details name="page-accordion" className={className} open={initialOpen}>
      <summary>
        {label}
        <Plus aria-hidden />
      </summary>
      <div className="accordion-body">{children}</div>
    </details>
  );
}

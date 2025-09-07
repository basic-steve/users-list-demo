import type { HtmlHTMLAttributes } from "react";

export interface SelectProps extends HtmlHTMLAttributes<HTMLSelectElement> {
  label?: string | undefined;
}

import type { ComponentProps, ReactNode } from "react";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Callout } from "fumadocs-ui/components/callout";
import {
  Tabs as UITabs,
  TabsContent,
  Tab as UITab,
} from "fumadocs-ui/components/tabs";
import type { MDXComponents } from "mdx/types";
import { OperatorsList } from "@/components/operators-list";

const admonitionMap: Record<string, "info" | "warn" | "warning" | "error" | "success"> = {
  note: "info",
  info: "info",
  tip: "success",
  success: "success",
  warning: "warning",
  warn: "warning",
  danger: "error",
  error: "error",
};

export type AdmonitionProps = {
  type?: string;
  title?: ReactNode;
  children?: ReactNode;
};

export function Admonition({ type = "info", title, children }: AdmonitionProps) {
  const variant = admonitionMap[type.toLowerCase()] ?? "info";
  return (
    <Callout type={variant} title={title} className="my-6">
      {children}
    </Callout>
  );
}

export type TabsProps = ComponentProps<typeof UITabs>;

export function TabGroup(props: TabsProps) {
  return <UITabs {...props} />;
}

export const Tab = UITab;
export const TabContent = TabsContent;

const walrusMdxComponents = {
  Admonition,
  TabGroup,
  Tab,
  TabContent,
  OperatorsList,
};

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...walrusMdxComponents,
    ...components,
  };
}

export { OperatorsList };

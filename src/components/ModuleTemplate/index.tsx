import type { ReactNode } from "react";

import Workspace from "@site/src/components/workspace";

type ModuleTemplateProps = {
  title: string;
  navigation: ReactNode;
  inspector: ReactNode;
  children: ReactNode;
};

export default function ModuleTemplate({
  title,
  navigation,
  inspector,
  children,
}: ModuleTemplateProps) {
  return (
    <Workspace
      title={title}
      navigation={navigation}
      inspector={inspector}
    >
      {children}
    </Workspace>
  );
}
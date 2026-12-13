export type ToolkitAction = {
  label: string;
  href: string;
  note?: string;
};

export type ToolkitTask = {
  id: string;
  text: string;
  detail: string;
  links?: ToolkitAction[];
};

export type ToolkitSection =
  | {
      type: "checklist";
      title: string;
      items: ToolkitTask[];
      id?: string; // optional stable id; if omitted we'll derive from title
    }
  | {
      type: "bullets";
      title: string;
      items: string[];
    }
  | {
      type: "text";
      title: string;
      text: string;
    }
  | {
      type: "actions";
      title: string;
      actions: ToolkitAction[];
    };

export type Toolkit = {
  slug: string;
  title: string;
  subtitle: string;
  sections: ToolkitSection[];
};

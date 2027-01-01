import { siteUrl } from "../../../site";

const integration = { requires: ["cmsblockApi"] };

export const website = {
  integration,
  data: {
    siteUrl,
    structured: {
      blockId: "website",
      templateId: "website",
      fields: [
        { key: "name", label: "Website name", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "inLanguage", label: "Language", type: "text" },
      ],
      initialContent: {
        name: "ReactEdge Go",
        description: "A Next.js starter for building sites with reusable widgets and AI coding agents.",
        inLanguage: "en-GB",
      },
    },
  },
};

export const organization = {
  integration,
  data: {
    structured: {
      blockId: "organization",
      templateId: "organization",
      fields: [
        { key: "name", label: "Organisation name", type: "text" },
        { key: "url", label: "Website URL", type: "text" },
        { key: "logo", label: "Logo URL", type: "text" },
        { key: "email", label: "Contact email", type: "text" },
      ],
      initialContent: {
        name: "ReactEdge",
        url: "https://www.reactedge.net/",
        logo: "",
        email: "herve@reactedge.net",
      },
    },
  },
};

type PageContent = { title: string; description: string; image: string };

export function pageContract(blockId: "page-home" | "page-privacy", initialContent: PageContent) {
  return {
    integration,
    data: {
      structured: {
        blockId,
        templateId: "webpage",
        fields: [
          { key: "title", label: "Page title", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "image", label: "Image URL", type: "text" },
        ],
        initialContent,
      },
    },
  };
}

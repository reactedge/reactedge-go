import { WidgetComponent } from "@reactedge/jsonldblock/ssr";
import { organization, pageContract, website } from "../contracts/jsonldblock";

type Props = {
  page: "page-home" | "page-privacy";
  title: string;
  description: string;
  image?: string;
};

export default function JsonLdBlock({ page, title, description, image = "" }: Props) {
  return (
    <>
      {page === "page-home" && <WidgetComponent contract={website} />}
      {page === "page-home" && <WidgetComponent contract={organization} />}
      <WidgetComponent contract={pageContract(page, { title, description, image })} />
    </>
  );
}

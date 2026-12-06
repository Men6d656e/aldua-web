import { redirect } from "next/navigation";

/** Legacy route kept only so old ads and links do not 404. */
export default function SellPage() {
  redirect("/contact");
}

import type { Metadata } from "next";
import MovedPage from "../components/MovedPage";

export const metadata: Metadata = {
  title: "Work | Sylvia Sun",
  alternates: { canonical: "/work" },
};

export default function MovedProjectPage() {
  return <MovedPage href="/work" />;
}

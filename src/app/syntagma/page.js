import { Suspense } from "react";
import Articles from "../Components/Articles";
import { ArticleListSkeleton } from "../Components/LoadingSkeleton";

export const metadata = {
  title: "Σύνταγμα",
};

export default function ConstitutionPage() {
  return (
    <Suspense fallback={<ArticleListSkeleton />}>
      <Articles />
    </Suspense>
  );
}

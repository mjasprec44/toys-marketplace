import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import Link from "next/link";

function NotFoundPage() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle className="text-2xl font-bold tracking-tight">
          404 - Not Found
        </EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          what you need below.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Link href="/" className="text-sm text-muted-foreground">
          Go to home
        </Link>
      </EmptyContent>
    </Empty>
  );
}

export default NotFoundPage;

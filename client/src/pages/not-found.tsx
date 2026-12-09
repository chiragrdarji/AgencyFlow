import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useRouter } from "wouter";

export default function NotFound() {
  const router = useRouter();
  if (router.ssrContext) {
    router.ssrContext.statusCode = 404;
  }

  return (
    <>
      <Helmet>
        <title>404 Page Not Found | SmartSync.One</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta
          name="description"
          content="The page you are looking for could not be found on SmartSync.One."
        />
      </Helmet>
      <div className="min-h-[70vh] w-full flex items-center justify-center bg-gray-50 px-4 py-16">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6">
            <div className="flex items-center mb-4 gap-2">
              <AlertCircle className="h-8 w-8 text-red-500 shrink-0" />
              <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
            </div>

            <p className="mt-2 text-sm text-gray-600 mb-6">
              The page you are looking for does not exist or may have been moved.
            </p>

            <Button asChild className="bg-primary hover:bg-primary-dark text-white">
              <Link href="/">Back to SmartSync.One Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

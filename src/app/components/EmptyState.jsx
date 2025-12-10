import { Card, CardContent } from "@/components/ui/card";

export default function EmptyState() {
  return (
  <div className="mt-20 flex justify-center">
            <Card className="w-full max-w-md text-center">
              <CardContent className="py-10">
                <p className="text-lg font-semibold text-gray-800">
                  No bins found
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  No data matches your current search or filter.
                </p>
              </CardContent>
            </Card>
          </div>
  )
}

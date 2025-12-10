"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpIcon, Edit2, Trash } from "lucide-react"
import { Badge } from "@/components/ui/badge";
export default function BinCard({ data }) {
  const { id, location, fullnessPercentage, status, lastCollected } = data;

  const statusColor = {
    empty: "text-green-600",
    partial: "text-yellow-600",
    full: "text-red-600",
  }[status];
  const almostFull = fullnessPercentage > 80
  return (
    <Card className={`w-full max-w-sm ${almostFull ? "animate-pulse" : "" }`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Bin #{id}
          {!almostFull && (
             <span className={`text-sm font-medium ${statusColor}`}>
            {status.toUpperCase()}
          </span>
            )}
            {almostFull && (
              <Badge variant="destructive" className="animate-bounce">
                Critical
              </Badge>
            )}
        </CardTitle>
        <CardDescription>{location}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <p className="mb-1 text-sm text-gray-600">Fullness</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-black transition-all"
              style={{ width: `${fullnessPercentage}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {fullnessPercentage}% full
          </p>
        </div>
        <div className="text-xs text-gray-500">
          Last collected:
          <span className="ml-1 font-medium text-gray-700">
            {new Date(lastCollected).toLocaleString()}
          </span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
      <Button variant="outline">   <Edit2 /></Button>
            <Button variant="outline" size="icon" aria-label="Submit">
              <Trash />
            </Button>
      </CardFooter>
    </Card>
  );
}

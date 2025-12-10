"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Search({
  searchValue,
  onSearchChange,
  statusValue,
  onStatusChange, }) {
  return (
    <>
<div className="flex w-full gap-2 ">
    <div className="mb-6 max-w-sm w-full">
      <Input
        type="text"
        placeholder="Search by bin ID or location..."
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        className="h-10"
      />
    </div>
     <div className="w-full max-w-[180px]">
        <Select value={statusValue} onValueChange={onStatusChange}>
          <SelectTrigger className="h-10">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="empty">Empty</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="full">Full</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
        </>

  );
}

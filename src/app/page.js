"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import BinCard from "./components/BinCard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import bins from "@/data/bins.json";
import SearchField from "./components/Search";

import { Button } from "@/components/ui/button";
import EmptyState from "./components/EmptyState";






export default function Home() {
  const ITEMS_PER_PAGE = 6;

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [status, setStatus] = useState("all");
  const filteredData = bins.filter((bin) => {
    const matchSearch =
      bin.location.toLowerCase().includes(search.toLowerCase()) ||
      bin.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      status === "all" ? true : bin.status === status
    return matchSearch && matchStatus;
  }).sort((a, b) => {
    return new Date(b.lastCollected) - new Date(a.lastCollected)
  });
  ;

  console.log(filteredData)
  // pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(start, end);
  // handle bug pagination when the data is on page 1
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1);
  }

  return (
    <>
      <>
        <Navbar />
        <div className="min-h-screen p-4 pb-24 flex flex-col">
          <h1 className="mb-6 text-2xl font-semibold">BIN Management</h1>
          <SearchField
            searchValue={search}
            onSearchChange={setSearch}
            statusValue={status}
            onStatusChange={setStatus}
          />
          <div className="flex-1">
            {filteredData.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedData.map((bin) => (
                  <BinCard key={bin.id} data={bin} />
                ))}
              </div>
            )}
          </div>
          {totalPages > 1 && (
            <div className="mt-6 flex justify-center gap-2 border-t pt-4 bg-white">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Prev
              </Button>

              {Array.from({ length: totalPages }).map((_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}

              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </>

    </>
  );
}

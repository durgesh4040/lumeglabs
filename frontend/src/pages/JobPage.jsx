

import { DataTable } from "@/components/DataTable";
import { columns } from "../config/column";
import Navbar from "@/components/Navbar";
import { CreateJobModal } from "@/components/Modal";
import { useState, useEffect } from "react";
import { getJobs, deleteJobs } from "@/helpers/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
const STATUS_OPTIONS = ["OPEN", "IN_PROGRESS", "BLOCKED", "DONE"];
const PRIORITY_OPTIONS = ["P0", "P1", "P2"];

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [filters, setFilters] = useState({
    status: [],
    priority: [],
  });
  // debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true);

        const data = await getJobs({
          search: debouncedSearch,
          status: filters.status.join(","),
          priority: filters.priority.join(","),
        });

        setJobs(data.data);
      } catch (err) {
        setError("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [debouncedSearch, filters]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this job?");
    if (!confirmed) return;

    try {
      await deleteJobs(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  const toggleFilter = (type, value) => {
    setFilters((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  };

  const clearFilters = () => {
    setFilters({ status: [], priority: [] });
    setSearch("");
  };

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="flex flex-col gap-4">
      <Navbar />
      <div className="px-4 py-3 border-b space-y-4">
        <Input
          placeholder="Search jobs (title, status, tags...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm focus-visible:ring-0"
        />
        <div className="flex gap-2 flex-wrap">
          <span className="text-sm font-medium mr-2">Status:</span>
          {STATUS_OPTIONS.map((s) => (
            <Button
              key={s}
              size="sm"
              variant={filters.status.includes(s) ? "default" : "outline"}
              onClick={() => toggleFilter("status", s)}
            >
              {s}
            </Button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <span className="text-sm font-medium mr-2">Priority:</span>
          {PRIORITY_OPTIONS.map((p) => (
            <Button
              key={p}
              size="sm"
              variant={filters.priority.includes(p) ? "default" : "outline"}
              onClick={() => toggleFilter("priority", p)}
            >
              {p}
            </Button>
          ))}
        </div>
        {(filters.status.length || filters.priority.length || search) && (
          <Button variant="ghost" onClick={clearFilters}>
            Clear Filters
          </Button>
        )}
      </div>
      <DataTable
        columns={columns({ onDelete: handleDelete })}
        data={jobs}
      />

      <CreateJobModal />
    </div>
  );
}

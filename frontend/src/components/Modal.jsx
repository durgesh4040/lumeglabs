
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createJobs } from "@/helpers/api";
import { Pause } from "lucide-react";

export function CreateJobModal({ open, setOpen }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "P1",
    status: "OPEN",
    tags: "",
    assignee: "",
    due_date: ""
  })
  const setValue = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }
  const handleSubmit =async  (e) => {
  e.preventDefault();
  const payload = {
    ...form,
    tags: form.tags
      ? form.tags.split(",").map((t) => t.trim())
      : [],
  };
 const data=await createJobs(payload);
 console.log(data)
  setOpen(false);
};

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Job</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <Label className="m-2">Title *</Label>
            <Input
              placeholder="Backend Developer"
              minLength={3}
              maxLength={80}
              required
              className="focus-visible:ring-0 focus-visible:border-input"
              value={form.title}
              onChange={(e) => setValue("title", e.target.value)}
            />
          </div>
          <div>
            <Label className="m-2">Description</Label>
            <Textarea
              placeholder="Job details..."
              maxLength={500}
              className="focus-visible:ring-0 focus-visible:border-input"
              value={form.description}
              onChange={(e) => setValue("description", e.target.value)}
            />
          </div>
          <div>
            <Label className="m-2">Priority</Label>
            <Select
              value={form.priority}
              onValueChange={(v) => setValue("priority", v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="P0">P0 (High)</SelectItem>
                <SelectItem value="P1">P1 (Medium)</SelectItem>
                <SelectItem value="P2">P2 (Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="m-2">Status</Label>
            <Select
              value={form.status}
              onValueChange={(v) => setValue("status", v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">OPEN</SelectItem>
                <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                <SelectItem value="BLOCKED">BLOCKED</SelectItem>
                <SelectItem value="DONE">DONE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="m-2">Tags</Label>
            <Input placeholder="frontend, backend, urgent"
              value={form.tags}
              onChange={(e) => setValue("tags", e.target.value)}
              className="focus-visible:ring-0 focus-visible:border-input"
            />
            <p className="text-xs text-muted-foreground">
              comma separated
            </p>
          </div>
          <div>
            <Label className="m-2">Assignee</Label>
            <Input placeholder="Rahul"
              value={form.assignee}
              onChange={(e) => setValue("assignee", e.target.value)}
              className="focus-visible:ring-0 focus-visible:border-input"
            />
          </div>
          <div>
            <Label className="m-2">Due Date</Label>
            <Input type="date"
              value={form.due_date}
              onChange={(e) => setValue("due_date", e.target.value)}
              className="focus-visible:ring-0 focus-visible:border-input" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-700 hover:bg-blue-400">Create Job</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

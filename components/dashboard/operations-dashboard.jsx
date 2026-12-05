"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  Clock3,
  FileImage,
  FileText,
  Filter,
  MapPin,
  Search,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const applications = [
  {
    id: "ZA-2026-0248",
    dealer: "Rudra Electric Mobility",
    contact: "Amit Sharma",
    location: "Jaipur, Rajasthan",
    department: "Finance",
    stage: "Financial verification",
    status: "Needs review",
    priority: "High",
    submitted: "Today, 10:40 AM",
    documents: ["PAN card", "GST certificate", "Balance sheets · 2"],
  },
  {
    id: "ZA-2026-0247",
    dealer: "Green Wheels Mobility",
    contact: "Neha Verma",
    location: "Indore, Madhya Pradesh",
    department: "Site review",
    stage: "Showroom inspection",
    status: "In progress",
    priority: "Normal",
    submitted: "Today, 9:15 AM",
    documents: ["Showroom layout", "Workshop layout", "Site photos · 4"],
  },
  {
    id: "ZA-2026-0246",
    dealer: "Aarav EV Solutions",
    contact: "Karan Patel",
    location: "Surat, Gujarat",
    department: "Compliance",
    stage: "Business documents",
    status: "Needs review",
    priority: "Normal",
    submitted: "Yesterday, 4:28 PM",
    documents: ["Aadhaar card", "PAN card", "GST certificate"],
  },
  {
    id: "ZA-2026-0245",
    dealer: "North Star E-Rides",
    contact: "Simran Kaur",
    location: "Ludhiana, Punjab",
    department: "Sales",
    stage: "Territory assessment",
    status: "Waiting on dealer",
    priority: "Low",
    submitted: "Yesterday, 1:05 PM",
    documents: ["Business plan", "Market details"],
  },
  {
    id: "ZA-2026-0244",
    dealer: "Shree Balaji Motors",
    contact: "Vikram Joshi",
    location: "Nashik, Maharashtra",
    department: "Finance",
    stage: "Investment review",
    status: "In progress",
    priority: "Normal",
    submitted: "Dec 3, 2:52 PM",
    documents: ["Investment plan", "Bank letter"],
  },
];

const departments = ["All departments", "Finance", "Compliance", "Site review", "Sales"];

const metrics = [
  {
    label: "New requests",
    value: "18",
    change: "+4",
    note: "since yesterday",
    icon: Building2,
    trend: "up",
  },
  {
    label: "In review",
    value: "12",
    change: "6",
    note: "assigned to your teams",
    icon: ShieldCheck,
    trend: "steady",
  },
  {
    label: "Waiting on dealer",
    value: "7",
    change: "-2",
    note: "since yesterday",
    icon: Clock3,
    trend: "down",
  },
  {
    label: "Due today",
    value: "3",
    change: "Needs attention",
    note: "across departments",
    icon: CalendarClock,
    trend: "alert",
  },
];

function StatusBadge({ status }) {
  const styles = {
    "Needs review": "bg-amber-50 text-amber-800 ring-amber-200",
    "In progress": "bg-blue-50 text-blue-800 ring-blue-200",
    "Waiting on dealer": "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return (
    <span
      className={
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset " +
        (styles[status] || "bg-slate-100 text-slate-700 ring-slate-200")
      }
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const isHigh = priority === "High";
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 text-xs " + (isHigh ? "text-rose-700" : "text-slate-500")
      }
    >
      <span className={"size-1.5 rounded-full " + (isHigh ? "bg-rose-500" : "bg-slate-300")} />
      {priority}
    </span>
  );
}

function MetricCard({ metric }) {
  const Icon = metric.icon;

  return (
    <Card className="gap-0 rounded-xl border-0 bg-white py-0 shadow-sm ring-1 ring-slate-200">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">{metric.label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{metric.value}</p>
          </div>
          <span className="flex size-9 items-center justify-center bg-amber-50 text-slate-700">
            <Icon aria-hidden="true" className="size-4" />
          </span>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          {metric.trend === "up" ? <ArrowUpRight className="size-3.5 text-emerald-600" /> : null}
          {metric.trend === "down" ? (
            <ArrowDownRight className="size-3.5 text-emerald-600" />
          ) : null}
          {metric.trend === "alert" ? (
            <span className="size-1.5 rounded-full bg-amber-500" />
          ) : null}
          <span
            className={
              metric.trend === "up" || metric.trend === "down"
                ? "font-semibold text-emerald-700"
                : ""
            }
          >
            {metric.change}
          </span>
          <span>{metric.note}</span>
        </p>
      </CardContent>
    </Card>
  );
}

function DocumentPreview({ name, index }) {
  const Icon =
    name.toLowerCase().includes("photo") || name.toLowerCase().includes("layout")
      ? FileImage
      : FileText;

  return (
    <div className="flex min-w-0 items-center gap-3 border border-slate-200 bg-white p-3">
      <div className="flex size-10 shrink-0 items-center justify-center bg-slate-50 text-slate-500">
        <Icon aria-hidden="true" className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-slate-800">{name}</p>
        <p className="mt-1 text-[10px] text-slate-500">
          {index === 0 ? "Preview available" : "Attachment"}
        </p>
      </div>
      <Button aria-label={"Preview " + name} className="size-8" size="icon" variant="ghost">
        <ArrowRight aria-hidden="true" />
      </Button>
    </div>
  );
}

export function OperationsDashboard({ username, userType }) {
  const [department, setDepartment] = useState("All departments");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(applications[0].id);
  const [reviewStarted, setReviewStarted] = useState(false);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();
    return applications.filter((application) => {
      const matchesDepartment =
        department === "All departments" || application.department === department;
      const matchesQuery =
        !query ||
        [application.id, application.dealer, application.contact, application.location]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesDepartment && matchesQuery;
    });
  }, [department, search]);

  const selectedApplication =
    filteredApplications.find((application) => application.id === selectedId) ||
    filteredApplications[0];

  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
      <section id="overview" className="scroll-mt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Zelio dealer operations
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Good morning, {username}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Track requests and move dealer applications through review.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs capitalize text-slate-500 sm:inline">
              Signed in as {userType}
            </span>
            <Button
              className="h-9 gap-2 border-slate-300 bg-white text-slate-700"
              variant="outline"
            >
              <CalendarClock aria-hidden="true" />
              This week
              <ChevronDown aria-hidden="true" className="size-3.5" />
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
      </section>

      <div className="mt-7 grid items-start gap-5 2xl:grid-cols-[minmax(0,1fr)_22rem]">
        <section id="applications" className="min-w-0 scroll-mt-6">
          <Card className="gap-0 rounded-xl border-0 bg-white py-0 shadow-sm ring-1 ring-slate-200">
            <CardHeader className="flex flex-col gap-4 border-b border-slate-100 px-4 py-4 sm:px-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-950">
                    Dealer application queue
                  </CardTitle>
                  <p className="mt-1 text-xs text-slate-500">
                    New requests and work currently assigned to a department.
                  </p>
                </div>
                <Button
                  className="h-9 gap-2 self-start border-slate-300 bg-white text-xs text-slate-700 sm:self-auto"
                  variant="outline"
                >
                  <Filter aria-hidden="true" />
                  Filters
                </Button>
              </div>

              <div
                id="departments"
                className="flex gap-1 overflow-x-auto border-b border-slate-100"
                role="tablist"
                aria-label="Filter by department"
              >
                {departments.map((item) => (
                  <button
                    aria-selected={department === item}
                    className={
                      "shrink-0 border-b-2 px-3 py-2 text-xs font-medium transition " +
                      (department === item
                        ? "border-[#e2b600] text-slate-950"
                        : "border-transparent text-slate-500 hover:text-slate-900")
                    }
                    key={item}
                    onClick={() => setDepartment(item)}
                    role="tab"
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
              <label className="flex h-10 max-w-sm items-center gap-2.5 border border-slate-200 px-3 focus-within:border-slate-400">
                <Search aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
                <input
                  className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-slate-400"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search dealer, location, or request ID"
                  value={search}
                />
              </label>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-slate-50/80">
                    <tr className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      <th className="px-4 py-3 sm:px-5">Dealer / request</th>
                      <th className="px-4 py-3">Department / stage</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Priority</th>
                      <th className="px-4 py-3">Received</th>
                      <th className="px-4 py-3">
                        <span className="sr-only">Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApplications.map((application) => (
                      <tr
                        className={
                          "border-t border-slate-100 transition hover:bg-slate-50 " +
                          (selectedId === application.id ? "bg-amber-50/40" : "")
                        }
                        key={application.id}
                      >
                        <td className="px-4 py-3.5 sm:px-5">
                          <p className="text-xs font-semibold text-slate-900">
                            {application.dealer}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500">{application.id}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="text-xs font-medium text-slate-800">
                            {application.department}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500">{application.stage}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={application.status} />
                        </td>
                        <td className="px-4 py-3.5">
                          <PriorityBadge priority={application.priority} />
                        </td>
                        <td className="px-4 py-3.5 text-[11px] text-slate-500">
                          {application.submitted}
                        </td>
                        <td className="px-4 py-3.5">
                          <Button
                            className="h-8 gap-1 px-2 text-xs text-slate-700"
                            onClick={() => {
                              setSelectedId(application.id);
                              setReviewStarted(false);
                            }}
                            type="button"
                            variant="ghost"
                          >
                            Review <ArrowRight aria-hidden="true" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {filteredApplications.length === 0 ? (
                      <tr>
                        <td className="px-5 py-12 text-center text-sm text-slate-500" colSpan={6}>
                          No requests match this search.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-[11px] text-slate-500 sm:px-5">
                <span>Showing {filteredApplications.length} sample requests</span>
                <button className="font-semibold text-slate-700 hover:text-slate-950" type="button">
                  View all requests
                </button>
              </div>
            </CardContent>
          </Card>

          <section id="tasks" className="mt-5 scroll-mt-6">
            <Card className="gap-0 rounded-xl border-0 bg-white py-0 shadow-sm ring-1 ring-slate-200">
              <CardHeader className="flex-row items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
                <div>
                  <CardTitle className="text-sm font-semibold text-slate-950">My tasks</CardTitle>
                  <p className="mt-1 text-xs text-slate-500">
                    Next actions across your assigned queue.
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                  8 open
                </span>
              </CardHeader>
              <CardContent className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
                {[
                  {
                    title: "Review financial statements",
                    dealer: "Rudra Electric Mobility",
                    due: "Due today",
                    icon: WalletCards,
                  },
                  {
                    title: "Confirm site inspection",
                    dealer: "Green Wheels Mobility",
                    due: "Due tomorrow",
                    icon: MapPin,
                  },
                  {
                    title: "Verify GST certificate",
                    dealer: "Aarav EV Solutions",
                    due: "Due in 2 days",
                    icon: ShieldCheck,
                  },
                ].map((task) => {
                  const Icon = task.icon;
                  return (
                    <div className="flex gap-3 border border-slate-200 p-3" key={task.title}>
                      <span className="flex size-8 shrink-0 items-center justify-center bg-slate-50 text-slate-600">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800">{task.title}</p>
                        <p className="mt-1 truncate text-[10px] text-slate-500">{task.dealer}</p>
                        <p className="mt-2 text-[10px] font-medium text-amber-800">{task.due}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </section>
        </section>

        <aside id="documents" className="scroll-mt-6">
          {selectedApplication ? (
            <Card className="gap-0 rounded-xl border-0 bg-white py-0 shadow-sm ring-1 ring-slate-200">
              <CardHeader className="gap-3 border-b border-slate-100 px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Selected request
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {selectedApplication.id}
                    </p>
                  </div>
                  <StatusBadge
                    status={reviewStarted ? "In progress" : selectedApplication.status}
                  />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-slate-950">
                    {selectedApplication.dealer}
                  </CardTitle>
                  <p className="mt-1 text-xs text-slate-500">{selectedApplication.contact}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    {selectedApplication.location}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-5 p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3">
                    <p className="text-[10px] text-slate-500">Current department</p>
                    <p className="mt-1 text-xs font-semibold text-slate-800">
                      {selectedApplication.department}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3">
                    <p className="text-[10px] text-slate-500">Current stage</p>
                    <p className="mt-1 text-xs font-semibold text-slate-800">
                      {selectedApplication.stage}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-800">Application documents</p>
                    <span className="text-[10px] text-slate-500">
                      {selectedApplication.documents.length} files
                    </span>
                  </div>
                  <div className="space-y-2">
                    {selectedApplication.documents.map((document, index) => (
                      <DocumentPreview index={index} key={document} name={document} />
                    ))}
                  </div>
                  <p className="mt-2 text-[10px] leading-4 text-slate-400">
                    Sample file list for layout preview. Document viewing will connect to the
                    application data.
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <Button
                    className="h-10 w-full bg-slate-950 text-white hover:bg-slate-800"
                    onClick={() => setReviewStarted(true)}
                    type="button"
                  >
                    {reviewStarted ? <Check aria-hidden="true" /> : null}
                    {reviewStarted ? "Review started" : "Start review"}
                    {!reviewStarted ? <ArrowRight aria-hidden="true" /> : null}
                  </Button>
                  <p className="mt-2 text-center text-[10px] text-slate-400">
                    Sample dashboard interaction only
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-xl border-0 bg-white shadow-sm ring-1 ring-slate-200">
              <CardContent className="p-8 text-center text-sm text-slate-500">
                Select a request to review its details and documents.
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}

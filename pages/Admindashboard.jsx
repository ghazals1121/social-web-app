import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, Chip, Progress, Skeleton, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function Admindashboard() {
    const [page, setPage] = useState(1);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <div className="flex items-center justify-between">
      <Breadcrumbs variant="solid" className="text-[var(--color-text)]">
      <BreadcrumbItem href="/admin" className="text-[var(--color-text)]">Admin</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      </Breadcrumbs>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Live</Chip>
      </div>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="col-span-1 lg:col-span-2 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[{label:"Moderation backlog", value:38}, {label:"Avg. resolution time", value:64}, {label:"SLA met", value:92}].map((s, i) => (
      <Card key={i} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col gap-3">
      <span className="text-sm text-[var(--color-text)]">{s.label}</span>
      <Progress value={s.value} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      <div className="flex justify-end"><Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{s.value}%</Chip></div>
      </CardBody>
      </Card>
      ))}
      </div>
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6">
      <div className="space-y-3">
      <Skeleton className="w-full h-6 rounded-xl" />
      <Skeleton className="w-full h-40 rounded-xl" />
      </div>
      </CardBody>
      </Card>
      </div>

      <div className="col-span-1">
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-0">
      <Table aria-label="Recent reports" className="text-[var(--color-text)]" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ID</TableColumn>
      <TableColumn className="text-[var(--color-text)]">Type</TableColumn>
      <TableColumn className="text-[var(--color-text)]">Actions</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:"RP-1001", type:"Spam"}, {id:"RP-1002", type:"Abuse"}].map((r)=> (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.type}</TableCell>
      <TableCell>
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]">Resolve</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">View</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}

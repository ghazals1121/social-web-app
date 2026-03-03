import { Button, Card, CardBody, CardHeader, Chip, Progress } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Admin() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h1 className="text-xl font-semibold text-[var(--color-text)]">Admin center</h1></CardHeader>
      <CardBody className="p-6 flex flex-col gap-4">
      <div className="flex gap-2 flex-wrap">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Moderation</Chip>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Users</Chip>
      </div>
      <div className="flex flex-wrap gap-3">
      <Link to="/admin/dashboard"><Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open dashboard</Button></Link>
      <Link to="/admin/content"><Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Moderate content</Button></Link>
      <Link to="/admin/users"><Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Manage users</Button></Link>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{label:"Reports resolved", value:72}, {label:"New users", value:45}, {label:"Active today", value:63}].map((s, i) => (
      <Card key={i} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">{s.label}</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{s.value}%</Chip>
      </div>
      <Progress value={s.value} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}

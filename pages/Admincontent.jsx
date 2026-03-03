import { Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Admincontent() {
    const data = [
      { id: "RP-1101", type: "Spam" },
      { id: "RP-1102", type: "Abuse" },
      { id: "RP-1103", type: "Spam" }
    ];
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState("all");
    const filtered = useMemo(() => data.filter(d => (tab === "all" || d.type.toLowerCase() === tab) && (!query || d.id.toLowerCase().includes(query.toLowerCase()))), [query, tab]);
    const [isOpen, setIsOpen] = useState(false);
    const [current, setCurrent] = useState(null);
    const openModal = (item) => { setCurrent(item); setIsOpen(true); };
    const closeModal = () => setIsOpen(false);
    const onApprove = (item) => { closeModal(); };
    const onReject = (item) => { closeModal(); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full flex flex-col gap-6">
      {/* Filters */}
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h3 className="text-lg font-semibold text-[var(--color-text)]">Filters</h3></CardHeader>
      <CardBody className="p-6 flex flex-col md:flex-row gap-4">
      <Input labelPlacement="outside-top" label="Search reports" value={query} onValueChange={setQuery} classNames={{ inputWrapper: "bg-[var(--color-background)]/70 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Tabs selectedKey={tab} onSelectionChange={setTab} classNames={{ tabList: "bg-[var(--color-background)]/70 rounded-xl p-1", cursor: "bg-[var(--color-primary)]", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="all" title="All" />
      <Tab key="spam" title="Spam" />
      <Tab key="abuse" title="Abuse" />
      </Tabs>
      <div className="flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{filtered.length} items</Chip>
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]" onPress={()=>{ setQuery(""); setTab("all"); }}>Reset</Button>
      </div>
      </CardBody>
      </Card>

      {/* Queue */}
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h3 className="text-lg font-semibold text-[var(--color-text)]">Queue</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Moderation queue" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ID</TableColumn>
      <TableColumn className="text-[var(--color-text)]">Type</TableColumn>
      <TableColumn className="text-[var(--color-text)]">Action</TableColumn>
      </TableHeader>
      <TableBody>
      {filtered.map((r) => (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.id}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.type}</TableCell>
      <TableCell>
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={()=>onApprove(r)}>Approve</Button>
      <Button size="sm" className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={()=>onReject(r)}>Reject</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]" onPress={()=>openModal(r)}>View</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Modal isOpen={isOpen} onClose={closeModal} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader>Report {current?.id}</ModalHeader>
      <ModalBody>
      <p className="text-sm text-[var(--color-text)]/80">Type: {current?.type}</p>
      <p className="text-sm text-[var(--color-text)]/80">Details: Suspicious activity reported by multiple users.</p>
      </ModalBody>
      <ModalFooter>
      <Button size="sm" className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={()=>onApprove(current)}>Approve</Button>
      <Button size="sm" className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={()=>onReject(current)}>Reject</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}

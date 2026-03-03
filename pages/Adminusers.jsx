import { Button, Card, CardBody, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Adminusers() {
    const data = Array.from({length: 22}).map((_, i) => ({ id: i+1, name: `User ${i+1}`, email: `user${i+1}@mail.com`, role: i % 3 === 0 ? 'admin' : 'member' }));
    const [q, setQ] = useState("");
    const filtered = useMemo(() => data.filter(d => !q || d.name.toLowerCase().includes(q.toLowerCase())), [q]);
    const [page, setPage] = useState(1);
    const pageSize = 6;
    const pages = Math.ceil(filtered.length / pageSize);
    const paged = useMemo(() => filtered.slice((page-1)*pageSize, page*pageSize), [filtered, page]);
    const [isOpen, setIsOpen] = useState(false);
    const [current, setCurrent] = useState(null);
    const open = (u) => { setCurrent(u); setIsOpen(true); };
    const close = () => setIsOpen(false);
    const ban = (u) => { /* perform ban */ };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full flex flex-col gap-6">
      {/* Search */}
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col md:flex-row gap-3">
      <Input labelPlacement="outside-top" label="Search users" value={q} onValueChange={setQ} classNames={{ inputWrapper: "bg-[var(--color-background)]/70 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <div className="flex items-end gap-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>setQ("")}>Reset</Button>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{filtered.length} results</Chip>
      </div>
      </CardBody>
      </Card>

      {/* Users Table */}
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-0">
      <Table aria-label="Users">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">USER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EMAIL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {paged.map((u) => (
      <TableRow key={u.id}>
      <TableCell className="text-[var(--color-text)]">{u.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{u.email}</TableCell>
      <TableCell className="text-[var(--color-text)]">{u.role}</TableCell>
      <TableCell>
      <Dropdown>
      <DropdownTrigger>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Row actions">
      <DropdownItem key="edit" onPress={()=>open(u)}>Edit role</DropdownItem>
      <DropdownItem key="ban" color="danger" onPress={()=>ban(u)}>Ban</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex justify-center py-4">
      <Pagination page={page} total={pages} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>

      {/* Edit role modal */}
      <Modal isOpen={isOpen} onClose={close} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader>Edit role</ModalHeader>
      <ModalBody>
      <p className="text-sm text-[var(--color-text)]/80">Change role for {current?.name}</p>
      </ModalBody>
      <ModalFooter>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={close}>Save</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}

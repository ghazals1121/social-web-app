import { Button, Card, CardBody, CardHeader, Checkbox, Chip, Input } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
          <section className="w-full">
      <Card className="max-w-md mx-auto bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="p-6 text-center"><h1 className="text-xl font-semibold text-[var(--color-text)]">Log in</h1></CardHeader>
      <CardBody className="p-6 flex flex-col gap-4">
      <Input labelPlacement="outside-top" label="Email" type="email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Password" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between">
      <Checkbox isSelected={remember} onValueChange={setRemember} className="text-[var(--color-text)]">Remember me</Checkbox>
      <Link to="/signup" className="text-sm text-[var(--color-primary)]">Create account</Link>
      </div>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] w-full">Log in</Button>
      <div className="flex items-center gap-2 mt-2">
      <Chip className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)] cursor-pointer">Continue with Google</Chip>
      <Chip className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)] cursor-pointer">Continue with GitHub</Chip>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

import { Button, Card, CardBody, CardHeader, Checkbox, Input } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agree, setAgree] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
          <section className="w-full">
      <Card className="max-w-md mx-auto bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="p-6 text-center"><h1 className="text-xl font-semibold text-[var(--color-text)]">Sign up</h1></CardHeader>
      <CardBody className="p-6 flex flex-col gap-4">
      <Input labelPlacement="outside-top" label="Name" value={name} onValueChange={setName} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Email" type="email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Password" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Checkbox isSelected={agree} onValueChange={setAgree} className="text-[var(--color-text)] text-sm">I agree to the terms and privacy policy</Checkbox>
      <Button isDisabled={!agree} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] w-full">Create account</Button>
      <p className="text-sm text-[var(--color-text)]/80 text-center">Already have an account? <Link to="/login" className="text-[var(--color-primary)]">Log in</Link></p>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

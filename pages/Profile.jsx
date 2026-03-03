import { Button, Card, CardBody } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex items-center justify-between gap-4">
      <div>
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Your profile hub</h2>
      <p className="text-sm text-[var(--color-text)]/80">Manage your profile or explore public profiles.</p>
      </div>
      <Link to="/profile/me">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Go to my profile</Button>
      </Link>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

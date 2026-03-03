import { Avatar, Button, Card, CardBody, CardHeader, Checkbox, Input, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [avatar, setAvatar] = useState("https://picsum.photos/seed/me/200/200");
    const [name, setName] = useState("Your Name");
    const [username, setUsername] = useState("username");
    const [email, setEmail] = useState("you@example.com");
    const [website, setWebsite] = useState("");
    const [isPublic, setIsPublic] = useState(true);
    const [emailNotifs, setEmailNotifs] = useState(true);
    const [pushNotifs, setPushNotifs] = useState(false);
    const [marketing, setMarketing] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-1 bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h3 className="text-lg font-semibold text-[var(--color-text)]">Profile</h3></CardHeader>
      <CardBody className="p-6 flex flex-col items-center gap-4">
      <Avatar src={avatar} className="w-24 h-24" radius="lg" />
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-5" onPress={()=>{}}>Upload avatar</Button>
      </CardBody>
      </Card>

      <Card className="lg:col-span-2 bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h3 className="text-lg font-semibold text-[var(--color-text)]">Account details</h3></CardHeader>
      <CardBody className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input labelPlacement="outside-top" label="Name" value={name} onValueChange={setName} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Username" value={username} onValueChange={setUsername} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Email" type="email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label="Website" value={website} onValueChange={setWebsite} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <div className="col-span-1 md:col-span-2 flex items-center justify-between py-2">
      <span className="text-sm text-[var(--color-text)]">Make profile public</span>
      <Switch isSelected={isPublic} onValueChange={setIsPublic} size="sm" />
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-3 mt-2">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6">Cancel</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h3 className="text-lg font-semibold text-[var(--color-text)]">Preferences</h3></CardHeader>
      <CardBody className="p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">Email notifications</span>
      <Switch isSelected={emailNotifs} onValueChange={setEmailNotifs} size="sm" />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">Push notifications</span>
      <Switch isSelected={pushNotifs} onValueChange={setPushNotifs} size="sm" />
      </div>
      <Checkbox isSelected={marketing} onValueChange={setMarketing} className="text-[var(--color-text)]">Receive product news and updates</Checkbox>
      <div className="flex justify-end gap-3 mt-2">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6">Discard</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Save preferences</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

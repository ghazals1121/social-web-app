import { Button, Card, CardBody, CardHeader, Chip, Image, Input, Textarea, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Createpost() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tags, setTags] = useState(["travel", "photo"]);
    const [newTag, setNewTag] = useState("");
    const sampleImages = [
      "https://pixabay.com/get/g3325610e0497fabaf4cbaf97785b731c24e88ca99dd3ffe91e92ccb21e2cc2c85eb2f347723f339f576a127afb08dcaaacf7dec6b4bbfe55cbb9f02ae9343b42_640.jpg",
      "https://pixabay.com/get/g45d15c42d3f05ebd5086c9bfe54942bd89210e8d059237fc0b8c99f326b63fa8907e4dbb5aa217d8ff81797b88c39cc18164f1c63e3adc74bfc759120bed1dd3_640.jpg",
      "https://pixabay.com/get/g44b901973007c0ecee5b15e89c55b4921ddddcaa1cb5993afff613e508d4d433e4d0f54d9f201be5d7c403c265815216b3afc0c2c03628cc239a4e7480995954_640.jpg"
    ];
    const [idx, setIdx] = useState(0);
    const [image, setImage] = useState(sampleImages[0]);
    const removeTag = (i) => setTags((arr) => arr.filter((_, k) => k !== i));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6"><h2 className="text-xl font-semibold text-[var(--color-text)]">Compose</h2></CardHeader>
      <CardBody className="p-6 flex flex-col gap-4">
      <Input labelPlacement="outside-top" label="Title" value={title} onValueChange={setTitle} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Textarea labelPlacement="outside-top" label="What's on your mind?" value={content} onValueChange={setContent} minRows={4} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <div className="flex flex-wrap gap-2">
      {tags.map((t, i) => (
      <Chip key={i} onClose={() => removeTag(i)} className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{t}</Chip>
      ))}
      <Input size="sm" placeholder="#add-tag" value={newTag} onValueChange={setNewTag} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-full h-9 px-3", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} onKeyDown={(e)=>{ if(e.key==='Enter' && newTag.trim()){ setTags([...tags, newTag.trim()]); setNewTag(''); } }} />
      </div>
      {image && (
      <div className="rounded-2xl overflow-hidden border border-[var(--color-border)]">
      <Image src={image} alt="preview" removeWrapper className="w-full max-h-80 object-cover" />
      </div>
      )}
      <div className="flex flex-wrap gap-3 justify-between">
      <div className="flex gap-3">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]" onPress={()=>setImage(sampleImages[(idx+1)%sampleImages.length])}>Upload image</Button>
      {image && <Button variant="light" className="rounded-full text-[var(--color-accent)]" onPress={()=>setImage(null)}>Remove</Button>}
      </div>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6" onPress={()=>{ /* onPost */ }}>Post</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Tips</h3>
      <ul className="list-disc pl-5 space-y-2">
      <li className="text-sm text-[var(--color-text)]/80">Add relevant tags to increase discoverability.</li>
      <li className="text-sm text-[var(--color-text)]/80">Use high-quality images for better engagement.</li>
      </ul>
      <div className="flex flex-wrap gap-2 mt-2">
      <Tooltip content="Popular tag"><Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">#travel</Chip></Tooltip>
      <Tooltip content="Popular tag"><Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">#inspo</Chip></Tooltip>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

import { useParams } from "react-router-dom";
import { ChatBubbleLeftIcon, HeartIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Image, Spinner, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Userprofile() {
    const [following, setFollowing] = useState(false);
    const pool = [
      "https://pixabay.com/get/g0c93cc249ca2dc342ce237988afec10bcc9ad201b8e61f5ad31cbbd346e4648dda1759b9a59b92d165f36423194f48c90be183f562fd044e8942ddbafddeab73_640.jpg",
      "https://pixabay.com/get/g4cf426428abf4e5ef87b83a11ab3385746722a4edd21d8c45acf4a5c98f34a22ed8dbf3257312639cdf26a046cdd10d48a4c87fc8dffb9fa93e946a61ed0edd6_640.jpg",
      "https://pixabay.com/get/g92bfbd3ea105ba8c056272033a708f221cad4f8d8182e4825ddc36495641f3abefbdd81c58be907a16c64b59d1441ab2012d5094eca6e31641ee7f946f26a745_640.jpg"
    ];
    const init = pool.map((image, i) => ({ image, time: `${i+1}h ago`, caption: "City lights and urban vibes." }));
    const [limit, setLimit] = useState(3);
    const [loading, setLoading] = useState(false);
    const visible = useMemo(() => init.slice(0, limit), [limit]);
    const loadMore = () => { setLoading(true); globalThis.setTimeout(() => { setLimit((l) => l + 3); setLoading(false); }, 600); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
      <Avatar src="https://pixabay.com/get/ga1cbb8fb8190c5a1cc749f15971a3fa58c8aa4bda5ed031890997241dee12e5e5bcb11939897f15d0a1cebccc32f90fed124c5fb6494f78fde73398ca71256dd_640.jpg" className="w-20 h-20" radius="lg" />
      <div className="flex-1">
      <h1 className="text-2xl font-semibold text-[var(--color-text)]">Alex Johnson</h1>
      <p className="text-sm text-[var(--color-text)]/70">@alex • Traveler</p>
      <div className="flex flex-wrap gap-2 mt-2">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Art</Chip>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Outdoors</Chip>
      </div>
      </div>
      <div className="flex gap-2">
      <Button className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] px-5" onPress={() => setFollowing((v)=>!v)}>{following ? "Following" : "Follow"}</Button>
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-5">Message</Button>
      </div>
      </CardBody>
      </Card>
      </section>

  <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {visible.map((post, idx) => (
      <Card key={idx} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center gap-3 p-4">
      <Avatar name="Alex" size="sm" />
      <div>
      <span className="text-sm font-medium text-[var(--color-text)]">Alex</span>
      <p className="text-xs text-[var(--color-text)]/70">{post.time}</p>
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Image src={post.image} alt="post" removeWrapper className="w-full h-48 object-cover rounded-b-2xl" />
      <div className="p-4 flex flex-col gap-3">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-fit">City</Chip>
      <p className="text-sm text-[var(--color-text)]">{post.caption}</p>
      <div className="flex items-center gap-3">
      <Tooltip content="Like"><Button isIconOnly variant="light" className="rounded-full"><HeartIcon className="w-5 h-5 text-[var(--color-text)]" /></Button></Tooltip>
      <Tooltip content="Comment"><Button isIconOnly variant="light" className="rounded-full"><ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" /></Button></Tooltip>
      <Tooltip content="Share"><Button isIconOnly variant="light" className="rounded-full"><PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" /></Button></Tooltip>
      </div>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      <div className="flex justify-center mt-6">
      {loading ? <Spinner className="text-[var(--color-primary)]" /> : (
      <Button onPress={loadMore} className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] px-6">Load more</Button>
      )}
      </div>
      </section>
      </div>
    </div>
  );
}

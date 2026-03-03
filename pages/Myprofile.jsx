import { ChatBubbleLeftIcon, HeartIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Image, Spinner, Tab, Tabs, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Myprofile() {
    const [following, setFollowing] = useState(false);
    const [activeTab, setActiveTab] = useState("posts");
    const pool = [
      "https://pixabay.com/get/g29fbb5430d439f5e42234c4da171ed4157827062235a94f723b5d142e57a4aa82ab6dba30895338815619d730da0196c16248be6d6a8750b2e9469611a630d54_640.jpg",
      "https://pixabay.com/get/g686128f106a3516e4c740ad5a2de676d2500753af1795201580004fe00fc19c54619389d67fb3d6e7d1999d8e0193f62568167c1d497e2d1534388e68742b50b_640.jpg",
      "https://pixabay.com/get/g9a8b5e2c13031851d852d65d5ec463d0362bf859e9b2e5d403d36266f041340087a5ed23b2dd37757fbee233fb4dfac232387a3e31d35ddc4bb814cb653578c8_640.jpg"
    ];
    const init = pool.map((image, i) => ({ image, time: `${i+1}h ago`, caption: "A day to remember." }));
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
      <Avatar src="https://pixabay.com/get/ga1cbb8fb8190c5a1cc749f15971a3fa58c8aa4bda5ed031890997241dee12e5e5bcb11939897f15d0a1cebccc32f90fed124c5fb6494f78fde73398ca71256dd_640.jpg" className="w-24 h-24" radius="lg" />
      <div className="flex-1 flex flex-col gap-2 text-center md:text-left">
      <h1 className="text-2xl font-semibold text-[var(--color-text)]">Your Name</h1>
      <p className="text-sm text-[var(--color-text)]/70">@username • Creator</p>
      <div className="flex flex-wrap gap-2 mt-2">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Photography</Chip>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Travel</Chip>
      </div>
      </div>
      <div className="flex gap-2">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-5">Share</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-5">Edit profile</Button>
      </div>
      </CardBody>
      </Card>
      </section>

  <section className="w-full">
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4">
      <Tabs selectedKey={activeTab} onSelectionChange={setActiveTab} classNames={{
      tabList: "bg-[var(--color-surface)]/60 rounded-xl p-1",
      cursor: "bg-[var(--color-primary)]",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="posts" title="Posts">
      <div className="p-4"><p className="text-sm text-[var(--color-text)]/80">Your latest posts will appear below.</p></div>
      </Tab>
      <Tab key="about" title="About">
      <div className="p-4"><p className="text-sm text-[var(--color-text)]/80">Write a short bio to let people know you.</p></div>
      </Tab>
      <Tab key="media" title="Media">
      <div className="p-4"><p className="text-sm text-[var(--color-text)]/80">Photos and videos you've shared.</p></div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {visible.map((post, idx) => (
      <Card key={idx} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center gap-3 p-4">
      <Avatar name="You" size="sm" />
      <div>
      <span className="text-sm font-medium text-[var(--color-text)]">You</span>
      <p className="text-xs text-[var(--color-text)]/70">{post.time}</p>
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Image src={post.image} alt="post" removeWrapper className="w-full h-48 object-cover rounded-b-2xl" />
      <div className="p-4 flex flex-col gap-3">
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

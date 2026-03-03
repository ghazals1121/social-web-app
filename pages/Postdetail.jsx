import { useParams } from "react-router-dom";
import { FlagIcon, HeartIcon, PaperAirplaneIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Image, Input, Spinner, Textarea, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Postdetail() {
    const [likes, setLikes] = useState(24);
    const heroImage = "https://pixabay.com/get/gcf59807677be8b83ef5aaba066f87989acbd927fa977017576610fa863da10859e6e3f8d711e87feed4ac8267a420eb4af55df5f3e637e4e15d8e049fac7a628_640.jpg";
    const seed = [
      { author: "Alex", text: "Amazing view!", time: "5m" },
      { author: "Riley", text: "I want to go there.", time: "12m" },
      { author: "Sam", text: "Looks peaceful.", time: "18m" }
    ];
    const [comments, setComments] = useState(seed);
    const [limit, setLimit] = useState(3);
    const [loading, setLoading] = useState(false);
    const [newComment, setNewComment] = useState("");
    const onLoadMore = () => { setLoading(true); globalThis.setTimeout(()=>{ setLimit((l)=>l+2); setLoading(false); }, 600); };
    const onDelete = (i) => setComments((arr) => arr.filter((_, k) => k !== i));
    const onSubmit = () => { if(!newComment.trim()) return; setComments([{ author: "You", text: newComment.trim(), time: "now" }, ...comments]); setNewComment(""); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardHeader className="flex items-center gap-3 p-4">
      <Avatar name="Jamie" size="sm" />
      <div className="flex-1">
      <h3 className="text-sm font-medium text-[var(--color-text)]">Jamie Lee</h3>
      <p className="text-xs text-[var(--color-text)]/70">2h ago</p>
      </div>
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Featured</Chip>
      </CardHeader>
      <CardBody className="p-0">
      <Image src={heroImage} alt="post" removeWrapper className="w-full max-h-[480px] object-cover" />
      <div className="p-4 flex flex-col gap-3">
      <p className="text-sm text-[var(--color-text)]">Weekend escape to the mountains. Nature never disappoints.</p>
      <div className="flex items-center gap-2">
      <Tooltip content="Like"><Button isIconOnly variant="light" className="rounded-full" onPress={()=>setLikes(likes+1)}><HeartIcon className="w-5 h-5 text-[var(--color-text)]" /></Button></Tooltip>
      <span className="text-sm text-[var(--color-text)]/80">{likes}</span>
      <Tooltip content="Share"><Button isIconOnly variant="light" className="rounded-full"><PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" /></Button></Tooltip>
      <Tooltip content="Report"><Button isIconOnly variant="light" className="rounded-full"><FlagIcon className="w-5 h-5 text-[var(--color-accent)]" /></Button></Tooltip>
      </div>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full flex flex-col gap-6">
      {/* Engagement bar */}
      <div className="flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">#mountains</Chip>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">#outdoors</Chip>
      </div>

      {/* Comments list */}
      <Card className="bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex flex-col gap-3">
      {comments.slice(0, limit).map((c, i) => (
      <div key={i} className="flex gap-3 p-2 rounded-xl hover:bg-[var(--color-background)]/40">
      <Avatar name={c.author} size="sm" />
      <div className="flex-1">
      <p className="text-sm text-[var(--color-text)]">{c.text}</p>
      <p className="text-xs text-[var(--color-text)]/70">{c.time}</p>
      </div>
      <Tooltip content="Delete"><Button isIconOnly variant="light" className="rounded-full" onPress={()=>onDelete(i)}><TrashIcon className="w-4 h-4 text-[var(--color-text)]" /></Button></Tooltip>
      </div>
      ))}
      <div className="flex justify-center mt-2">
      {loading ? <Spinner className="text-[var(--color-primary)]" /> : (
      <Button onPress={onLoadMore} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-5">Load more</Button>
      )}
      </div>
      </CardBody>
      </Card>

      {/* Add comment */}
      <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex flex-col gap-3">
      <Textarea labelPlacement="outside-top" label="Add a comment" value={newComment} onValueChange={setNewComment} minRows={3} classNames={{ inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <div className="flex justify-end">
      <Button className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] px-6" onPress={onSubmit}>Comment</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

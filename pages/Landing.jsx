import { ChatBubbleLeftIcon, FireIcon, HeartIcon, PaperAirplaneIcon, StarIcon, UserIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Image, Spinner, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const imagePool = [
      "https://pixabay.com/get/gcf59807677be8b83ef5aaba066f87989acbd927fa977017576610fa863da10859e6e3f8d711e87feed4ac8267a420eb4af55df5f3e637e4e15d8e049fac7a628_640.jpg",
      "https://pixabay.com/get/gce5eadf6168d77d0f3ac5cf2bc6f16e5331b3c47add2244a1546f53ed549f8d338d106e666aa9b61048c63f47b9aefee0e4e31582fbe201bcdcf036e56373045_640.jpg",
      "https://pixabay.com/get/gd7128c3544cde0c6d838743b5a04dd176675c58136d0ee401d60baf13d1c865b3b9388e40538c21d7dcf8877391cf37af34809bfa172e07f5864d2780db7b3ac_640.jpg",
      "https://pixabay.com/get/gf00148c559378e36045d64ff341932432d1f53b4408b8588459008b7aadc7ce70875b56fecc6630d72c18ef936bba9bc5f05066062da562ccd43164bbbab1949_640.jpg",
      "https://pixabay.com/get/g0f0c6539377a247a93c74e5c9d053208b7f638f00a3991f4e2911de7e8d3f0b1c5e5c7953530c559a07253db551b7483cc72a9ec0b853d488f2ecdfbaece19bf_640.jpg",
      "https://pixabay.com/get/g6e2b5a746a774adca22fe8cb62cdc12026ed842ba560feebe6958b019e11998bbd4c1152c09fe7f287055cb9b63164eb40aa9380c4b20d9d01ccb28add541d8b_640.jpg"
    ];
    const seedPosts = imagePool.map((image, i) => ({
      image,
      author: ["Alex", "Jamie", "Taylor", "Jordan"][i % 4],
      time: `${(i+1)*3}m ago`,
      title: "Exploring new places and sharing memories"
    }));
    const [page, setPage] = useState(1);
    const pageSize = 3;
    const [loading, setLoading] = useState(false);
    const visiblePosts = useMemo(() => seedPosts.slice(0, page * pageSize), [page]);
    const onLoadMore = () => {
      setLoading(true);
      globalThis.setTimeout(() => { setPage((p) => p + 1); setLoading(false); }, 600);
    };
    const onLike = (idx) => {};
    const onComment = (idx) => {};
    const onShare = (idx) => {};
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
          <section className="w-full rounded-2xl bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] p-8 md:p-16 shadow-primary">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--color-text)]">Connect. Share. Inspire.</h1>
      <p className="text-base md:text-lg text-[var(--color-text)]/90 max-w-2xl">A modern social space to share your stories, discover trends, and build meaningful connections.</p>
      <div className="flex flex-col sm:flex-row gap-4 mt-4">
      <Link to="/signup">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 hover:bg-[var(--color-surface)] transition-transform hover:scale-105 active:scale-95">Get started free</Button>
      </Link>
      <Link to="/create">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-8 hover:bg-[var(--color-background)]/10">Create a post</Button>
      </Link>
      </div>
      </div>
      </section>
  <section className="w-full">
      <h2 className="text-xl font-semibold mb-4 text-[var(--color-text)]">Trending now</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {visiblePosts.map((post, idx) => (
      <Card key={idx} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center gap-3 p-4">
      <Avatar name={post.author} size="sm" />
      <div className="flex flex-col">
      <span className="text-sm font-medium text-[var(--color-text)]">{post.author}</span>
      <span className="text-xs text-[var(--color-text)]/70">{post.time}</span>
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Image 
      src={post.image}
      alt={post.title}
      removeWrapper
      className="w-full h-52 object-cover rounded-b-2xl"
      />
      <div className="p-4 flex flex-col gap-3">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-fit">Trending</Chip>
      <p className="text-sm text-[var(--color-text)]">{post.title}</p>
      <div className="flex items-center gap-3">
      <Tooltip content="Like" placement="top" className="rounded-md">
      <Button isIconOnly variant="light" className="rounded-full hover:bg-[var(--color-primary)]/10" onPress={() => onLike(idx)}>
      <HeartIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      <Tooltip content="Comment" placement="top" className="rounded-md">
      <Button isIconOnly variant="light" className="rounded-full hover:bg-[var(--color-primary)]/10" onPress={() => onComment(idx)}>
      <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      <Tooltip content="Share" placement="top" className="rounded-md">
      <Button isIconOnly variant="light" className="rounded-full hover:bg-[var(--color-primary)]/10" onPress={() => onShare(idx)}>
      <PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      </div>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      <div className="flex justify-center mt-6">
      {loading ? (
      <Spinner className="text-[var(--color-primary)]" />
      ) : (
      <Button onPress={onLoadMore} className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)] px-6 hover:opacity-90">Load more</Button>
      )}
      </div>
      </section>
  <section className="w-full">
      <h2 className="text-xl font-semibold mb-4 text-[var(--color-text)]">Why join?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{
      title: "Vibrant community",
      desc: "Follow creators, join conversations, and find your people.",
      icon: UserIcon
      },{
      title: "Discover trends",
      desc: "Stay inspired with curated feeds and trending posts.",
      icon: FireIcon
      },{
      title: "Showcase yourself",
      desc: "Build your profile and highlight your best moments.",
      icon: StarIcon
      }].map((f, i) => (
      <Card key={i} className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardBody className="p-6 flex flex-col gap-4">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] flex items-center justify-center">
      <f.icon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-text)]">{f.title}</h3>
      <p className="text-sm text-[var(--color-text)]/80">{f.desc}</p>
      <div>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Free to start</Chip>
      </div>
      <Button variant="light" className="rounded-full w-fit text-[var(--color-primary)] px-4">Learn more</Button>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl shadow-primary max-w-3xl mx-auto">
      <CardBody className="p-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-center md:text-left">
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">Ready to dive in?</h3>
      <p className="text-sm text-[var(--color-text)]/80 mt-1">Create your account and start sharing today.</p>
      </div>
      <div className="flex gap-3">
      <Link to="/signup">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6 hover:opacity-90">Sign up</Button>
      </Link>
      <Link to="/login">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6 hover:bg-[var(--color-background)]/10">Log in</Button>
      </Link>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}

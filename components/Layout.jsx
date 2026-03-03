
        import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Button, Badge, Switch, Popover, PopoverTrigger, PopoverContent, Card, CardBody } from "@heroui/react";
import { 
  HomeIcon,
  UserIcon,
  Cog6ToothIcon,
  PlusIcon,
  BellIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [notifications, setNotifications] = useState([
  { from: "Alex", text: "liked your post", time: "2m" },
  { from: "Jamie", text: "commented: Great shot!", time: "10m" }
  ]);

  const navItems = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/create", label: "Create", icon: PlusIcon },
  { to: "/profile", label: "Profile", icon: UserIcon },
  { to: "/settings", label: "Settings", icon: Cog6ToothIcon },
  { to: "/admin", label: "Admin", icon: AdjustmentsHorizontalIcon },
  { to: "/login", label: "Login", icon: UserIcon },
  { to: "/signup", label: "Sign up", icon: UserIcon }
  ];

  useEffect(() => {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = (v) => {
  setIsDark(v);
  };
        return (
            <div className="min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex w-64 flex-col border-r border-[var(--color-border)] p-4 gap-4 sticky top-0 h-screen bg-[var(--color-surface)]/60 backdrop-blur-md">
    <div className="flex items-center gap-2 px-2 py-3">
    <div className="h-9 w-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-primary">
    <span className="text-[var(--color-text)] font-bold">SW</span>
    </div>
    <span className="font-semibold text-[var(--color-text)] text-lg">Social Web App</span>
    </div>
    <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-2">
    <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
    <NavLink key={item.to} to={item.to} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]" className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[var(--color-primary)]/10 transition-colors group">
    <item.icon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary-light)]" />
    <span className="text-sm text-[var(--color-text)] group-[.active]:text-[var(--color-primary-light)]">{item.label}</span>
    </NavLink>
    ))}
    </nav>
    </CardBody>
    </Card>
    <div className="mt-auto p-2 rounded-2xl bg-[var(--color-background)]/80 border border-[var(--color-border)]">
    <p className="text-xs text-[var(--color-text)] opacity-80">Tip: Use the Create button to share your thoughts.</p>
    </div>
    </aside>

    {/* Content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Bar */}
    <header className="sticky top-0 z-40">
    <Navbar maxWidth="xl" className="mx-2 mt-2 rounded-2xl bg-[var(--color-background)]/80 backdrop-blur-md border border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <span className="text-[var(--color-text)] font-semibold">Social Web App</span>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="max-w-xl w-full">
    <Input
    aria-label="Search"
    labelPlacement="outside"
    placeholder="Search..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-full",
    inputWrapper: "bg-[var(--color-surface)]/60 border border-[var(--color-border)] rounded-xl input-focus-primary",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2">
    {/* Theme toggle */}
    <div className="hidden sm:flex items-center">
    <Switch
    size="sm"
    isSelected={isDark}
    onValueChange={toggleTheme}
    classNames={{
    base: "px-0",
    }}
    thumbIcon={({isSelected, className}) => (
    isSelected ? <span className={`${className} inline-block w-3 h-3 rounded-full bg-[var(--color-text)]`} /> : <span className={`${className} inline-block w-3 h-3 rounded-full bg-[var(--color-primary-light)]`} />
    )}
    />
    </div>

    {/* Notifications */}
    <Popover placement="bottom-end">
    <PopoverTrigger>
    <Button variant="light" className="rounded-full min-w-0 w-10 h-10 p-0 hover:bg-[var(--color-primary)]/10">
    <Badge content={notifications.length} color="danger" size="sm">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </PopoverTrigger>
    <PopoverContent className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-3 w-72">
    <div className="flex items-center justify-between mb-2">
    <span className="text-sm font-semibold text-[var(--color-text)]">Notifications</span>
    <Button size="sm" variant="light" onPress={() => setNotifications([])} className="rounded-lg text-[var(--color-primary)]">Mark all read</Button>
    </div>
    <div className="flex flex-col gap-2 max-h-64 overflow-auto">
    {notifications.length === 0 ? (
    <span className="text-xs text-[var(--color-text)]/70">You're all caught up.</span>
    ) : (
    notifications.map((n, i) => (
    <div key={i} className="flex items-start gap-2 p-2 rounded-xl hover:bg-[var(--color-background)]/50 transition-colors">
    <Avatar name={n.from} size="sm" />
    <div className="flex-1">
    <p className="text-sm text-[var(--color-text)]">{n.text}</p>
    <p className="text-xs text-[var(--color-text)]/70">{n.time}</p>
    </div>
    </div>
    ))
    )}
    </div>
    </PopoverContent>
    </Popover>

    {/* User menu */}
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="rounded-full min-w-0 w-10 h-10 p-0 hover:bg-[var(--color-primary)]/10">
    <Avatar size="sm" name="You" className="text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]" onPress={() => {} }>Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]" onPress={() => {} }>Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu>
    {navItems.map((item) => (
    <NavbarMenuItem key={item.to}>
    <NavLink to={item.to} activeClassName="text-[var(--color-primary-light)]" className="flex items-center gap-3 px-2 py-2 rounded-lg text-[var(--color-text)]">
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>
    </header>

    {/* Main content */}
    <main className="flex-1 p-3 md:p-6">
    {children}
    </main>
    </div>
    </div>
        );
        }

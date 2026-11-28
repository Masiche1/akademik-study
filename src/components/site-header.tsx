import { Link } from "react-router-dom";
import {
  LineChart,
  LogIn,
  LogOut,
  Menu,
  Presentation,
  ShieldCheck,
  UserPlus,
  UserRound,
} from "lucide-react";
import {
  Authenticated,
  Unauthenticated,
  AuthLoading,
  useQuery,
} from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { useAuth } from "@/hooks/use-auth.ts";
import { useAccount } from "@/hooks/use-account.ts";

const NAV_LINKS = [
  { label: "CBE", href: "/cbe-pathway" },
  { label: "KCSE", href: "/kcse-pathway" },
  { label: "STEM", href: "/stem-pathway" },
];

const sectionLabel =
  "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

export function Logo() {
  return (
    <Link to="/" className="flex cursor-pointer items-center gap-2">
      <img
        src="/brand/logo-128.png"
        alt=""
        width={32}
        height={32}
        className="size-8"
      />
      <span className="font-serif text-xl font-semibold tracking-tight">
        Akademik Study
      </span>
    </Link>
  );
}

function useIsAdmin() {
  return useQuery(api.admin.users.isAdmin, {});
}

function TeachLink() {
  const me = useQuery(api.account.me, {});
  if (me?.accountType !== "educator") return null;
  return (
    <Link
      to="/teach"
      className="flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
    >
      <Presentation className="size-4" />{" "}
      <span className="hidden sm:inline">Teach</span>
    </Link>
  );
}

function AdminLink() {
  const admin = useIsAdmin();
  if (!admin) return null;
  return (
    <Link
      to="/admin"
      className="flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
    >
      <ShieldCheck className="size-4" />{" "}
      <span className="hidden sm:inline">Admin</span>
    </Link>
  );
}

/** Dot shown until a new user picks learner or educator. */
function useNeedsSetup() {
  const account = useAccount();
  return (
    account !== undefined && account !== null && account.accountType === null
  );
}

/** Auth section inside the mobile menu: account links and sign out for members, sign in/up for guests. */
function MobileAuthItems() {
  const account = useAccount();
  const { signout, signin, isLoading } = useAuth();
  const needsSetup = useNeedsSetup();

  if (account === undefined) return null;

  return account === null ? (
    <>
      <DropdownMenuSeparator />
      <div className="grid gap-1 border-t p-1 pt-2">
        <DropdownMenuItem
          className="cursor-pointer justify-center bg-primary font-medium text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground"
          disabled={isLoading}
          onSelect={() => void signin()}
        >
          <UserPlus className="size-4" /> Sign up free
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer justify-center"
          disabled={isLoading}
          onSelect={() => void signin()}
        >
          <LogIn className="size-4" /> Sign in
        </DropdownMenuItem>
      </div>
    </>
  ) : (
    <>
      <DropdownMenuSeparator />
      <DropdownMenuLabel className="truncate">
        {account.name ?? account.email ?? "Your account"}
      </DropdownMenuLabel>
      <DropdownMenuItem asChild className="cursor-pointer">
        <Link to="/progress">
          <LineChart className="size-4" /> My progress
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem asChild className="cursor-pointer">
        <Link to="/account">
          <UserRound className="size-4" /> My account
          {needsSetup && (
            <span className="ml-auto text-xs text-chart-1">Set up</span>
          )}
        </Link>
      </DropdownMenuItem>
      {account.accountType === "educator" && (
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link to="/teach">
            <Presentation className="size-4" /> Teacher portal
          </Link>
        </DropdownMenuItem>
      )}
      {account.isPlatformAdmin && (
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link to="/admin">
            <ShieldCheck className="size-4" /> Admin portal
          </Link>
        </DropdownMenuItem>
      )}
      <DropdownMenuSeparator />
      <DropdownMenuItem
        className="cursor-pointer"
        onSelect={() => void signout()}
      >
        <LogOut className="size-4" /> Sign out
      </DropdownMenuItem>
    </>
  );
}

/** Hamburger menu — mobile only. Carries the nav links plus all auth actions. */
function MobileMenu() {
  const needsSetup = useNeedsSetup();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          size="sm"
          className="relative cursor-pointer sm:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-4" /> Menu
          {needsSetup && (
            <span
              className="absolute right-1 top-1 size-2 rounded-full bg-chart-1"
              aria-label="Finish setting up your account"
            />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className={sectionLabel}>
          Curricula
        </DropdownMenuLabel>
        {NAV_LINKS.map((item) => (
          <DropdownMenuItem key={item.label} asChild className="cursor-pointer">
            <Link to={item.href}>{item.label}</Link>
          </DropdownMenuItem>
        ))}
        <Authenticated>
          <MobileAuthItems />
        </Authenticated>
        <Unauthenticated>
          <MobileAuthItems />
        </Unauthenticated>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Logo />
        <div className="flex items-center gap-1 sm:gap-2">
          <nav
            className="hidden items-center gap-1 sm:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="cursor-pointer rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <AuthLoading>
            <Skeleton className="hidden h-9 w-24 sm:block" />
          </AuthLoading>
          <div className="hidden items-center gap-1 sm:flex">
            <Unauthenticated>
              <SignInButton size="sm" />
            </Unauthenticated>
            <Authenticated>
              <Link
                to="/progress"
                className="flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <LineChart className="size-4" />{" "}
                <span className="hidden lg:inline">My progress</span>
              </Link>
              <Link
                to="/account"
                className="flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <UserRound className="size-4" />{" "}
                <span className="hidden lg:inline">Account</span>
              </Link>
              <TeachLink />
              <AdminLink />
              <SignInButton size="sm" variant="ghost" />
            </Authenticated>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

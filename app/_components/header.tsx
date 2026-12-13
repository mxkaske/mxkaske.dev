import { cn } from "../../lib/utils";
import { Name } from "./name";
import { Button } from "../../components/content/button";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Link } from "@hamur/adapter-react";

const level = [
  {
    name: "Home",
    href: "https://www.mxkaske.dev",
    active: "www",
  },
  {
    name: "Craft",
    href: "https://craft.mxkaske.dev",
    active: "craft",
  },
  {
    name: "Brew",
    href: "https://brew.mxkaske.dev",
    active: "brew",
  },
  {
    name: "Gallery",
    href: "https://gallery.mxkaske.dev",
    active: "gallery",
  },
];

export function Header({
  className,
  ...props
}: React.PropsWithChildren<React.HTMLAttributes<HTMLElement>>) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  // In production the section is the subdomain (craft.mxkaske.dev). Anywhere
  // else (the apex domain, localhost, a preview URL) it is the first path
  // segment, and no segment means home.
  useEffect(() => {
    const host = window.location.host.split(".")[0];
    const segment = pathname.split("/")[1];
    const match = level.find(
      (item) => item.active === host || item.active === segment,
    );
    setActive(match?.active ?? "www");
  }, [pathname]);

  // On a phone the sections fold into one button; a new page closes it.
  const [open, setOpen] = useState(false);
  const navId = useId();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6",
        className,
      )}
      {...props}
    >
      <Name />
      {/* Below `sm` the row does not fit beside the name, so it becomes a
        bracketed button that names the current section and lists the rest
        as rows under the header. The section is only known after mount, so
        the label stays hidden (but keeps its place) until then, rather than
        flashing a wrong one. */}
      <Button
        type="button"
        aria-expanded={open}
        aria-controls={navId}
        onClick={() => setOpen((value) => !value)}
        className={cn("sm:hidden", !active && "invisible")}
      >
        {level.find((item) => item.active === active)?.name ?? "menu"}{" "}
        <span aria-hidden>{open ? "-" : "+"}</span>
      </Button>
      <nav
        id={navId}
        aria-label="Sections"
        className={cn(
          "w-full flex-col sm:flex sm:w-auto sm:flex-row sm:gap-[1ch]",
          open ? "flex" : "hidden",
        )}
      >
        {level.map((item) => (
          // Bracketed like every button: the brackets turn foreground on
          // hover. Rows on a phone are full-width and 44px tall; in the
          // desktop row the padding only grows the tap target.
          <Button key={item.name} asChild className="py-2.5 sm:py-2">
            <Link
              to={item.href}
              aria-current={active === item.active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          </Button>
        ))}
      </nav>
    </header>
  );
}

import { cn } from "../../lib/utils";
import { Name } from "./name";
import { Button } from "../../components/content/button";
import { Link, useHead, useRequestURL, useRoute } from "@hamur/adapter-react";
import header from "./header.script.ts?script";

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
  useHead({ script: [header] });

  // In production the section is the subdomain (craft.mxkaske.dev). Anywhere
  // else (the apex domain, localhost, a preview URL) it is the first path
  // segment, and no segment means home.
  const host = useRequestURL().host.split(".")[0];
  const segment = useRoute().path.split("/")[1];
  const active =
    level.find((item) => item.active === host || item.active === segment) ??
    level[0];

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
        as rows under the header (header.script.ts opens it). Without
        JavaScript the rows are simply there. */}
      <Button
        type="button"
        aria-expanded={false}
        aria-controls="sections"
        className="group peer sm:hidden [@media(scripting:none)]:hidden"
      >
        {active.name}{" "}
        <span
          aria-hidden
          className="before:content-['+'] group-aria-expanded:before:content-['-']"
        />
      </Button>
      <nav
        id="sections"
        aria-label="Sections"
        className="hidden w-full flex-col peer-aria-expanded:flex sm:flex sm:w-auto sm:flex-row sm:gap-[1ch] [@media(scripting:none)]:flex"
      >
        {level.map((item) => (
          // Bracketed like every button: the brackets turn foreground on
          // hover. Rows on a phone are full-width and 44px tall; in the
          // desktop row the padding only grows the tap target.
          <Button key={item.name} asChild className="py-2.5 sm:py-2">
            <Link
              to={item.href}
              aria-current={active === item ? "page" : undefined}
            >
              {item.name}
            </Link>
          </Button>
        ))}
      </nav>
    </header>
  );
}

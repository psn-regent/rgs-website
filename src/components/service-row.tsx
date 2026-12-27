import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { AnimatedArt } from "./animated-art";

type Props = Pick<Service, "slug" | "name" | "summary" | "image"> & {
  index: string;
};

export function ServiceRow({ index, slug, name, summary, image }: Props) {
  return (
    <section className="service-band" data-reveal>
      <Link href={"/services/" + slug}>
        <span className="index" aria-hidden="true">
          {index}
        </span>
        <AnimatedArt image={image} />
        <h3>{name}</h3>
        <p>{summary}</p>
        <span className="circle">
          <ArrowUpRight />
        </span>
      </Link>
    </section>
  );
}

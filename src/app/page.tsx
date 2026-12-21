import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { home, number } from "@/content/site";
import { services } from "@/content/services";
import { Art, Enquire } from "@/components/ui";
import { Hero } from "@/components/hero";
import { meta } from "@/lib/seo";
export const metadata = meta("/", home);
export default function Home() {
  return (
    <>
      <Hero />
      <section className="section wrap" id="services" aria-labelledby="what">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Our services</p>
            <h2 id="what">{home.servicesHeading}</h2>
          </div>
          <Link href="/services" className="text-link">
            View all services <ArrowRight size={20} />
          </Link>
        </div>
        <div>
          {services.map((s, i) => (
            <section key={s.slug} className="service-band" data-reveal>
              <Link href={"/services/" + s.slug}>
                <span className="index" aria-hidden="true">
                  {number(i)}
                </span>
                <Art image={s.image} />
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </Link>
            </section>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">How we work</p>
            <h2>{home.storyHeading}</h2>
            <p>
              A student moves to a different course. Who updates their
              timetable? When can they see the new modules? What happens to the
              attendance register?
            </p>
            <p>
              We bring registry, technology and support teams together to follow
              that one change all the way to the student’s screen.
            </p>
            <Link href="/about" className="text-link">
              Meet Regent Global Services <ArrowUpRight size={19} />
            </Link>
          </div>
          <div data-reveal>
            <Image
              src="/art/campus.webp"
              alt=""
              width={1536}
              height={1024}
              unoptimized
              className="photo"
            />
          </div>
        </div>
      </section>
      <Enquire />
    </>
  );
}

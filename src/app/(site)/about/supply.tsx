import Link from "next/link";
import port from "@/assets/hero-port.jpg";
import { products } from "@/lib/products";

function Activity({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h4 className="mt-6 text-2xl md:text-3xl">{title}</h4>
      <p className="mt-2 max-w-md leading-relaxed text-foreground/80">{text}</p>
    </>
  );
}

export function Supply() {
  return (
    <>
      <h3 className="text-2xl text-primary md:text-3xl">What we supply</h3>
      <div className="mt-10 grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <div className="h-72 overflow-hidden rounded-sm md:h-[30rem]">
            <img
              src={port.src}
              alt="Cranes loading containers at a port"
              loading="lazy"
              className="size-full origin-[52%_42%] scale-[1.9] object-cover"
            />
          </div>
          <Activity
            title="Industrial Machinery & Equipment"
            text="We supply machinery, industrial equipment and spare parts to businesses across international markets."
          />
        </div>
        <div className="md:col-span-5 md:mt-28">
          <ul className="flex h-80 gap-1.5 md:h-[30rem]">
            {products.slice(0, 3).map((p) => (
              <li
                key={p.id}
                className="min-w-0 flex-1 transition-[flex-grow] duration-500 ease-out focus-within:grow-[1.8] hover:grow-[1.8] motion-reduce:transition-none"
              >
                <Link
                  href={"/products#" + p.id}
                  className="group flex h-full flex-col gap-3 text-sm transition hover:text-primary"
                >
                  <img
                    src={p.image.src}
                    alt=""
                    loading="lazy"
                    className="min-h-0 flex-1 rounded-sm object-cover"
                  />
                  <span className="h-10 leading-tight">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Activity
            title="Raw Materials"
            text="We wholesale and supply raw materials to manufacturers and industrial customers worldwide."
          />
        </div>
      </div>
    </>
  );
}

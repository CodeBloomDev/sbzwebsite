import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { products } from "@/lib/products";

const origins = [...new Set(products.map((p) => p.origin))].sort();

export function OriginSelect({
  origin,
  setOrigin,
}: {
  origin: string;
  setOrigin: (origin: string) => void;
}) {
  return (
    <>
      <label
        htmlFor="origin"
        className="mt-6 block text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        Origin
      </label>
      <Select value={origin} onValueChange={setOrigin}>
        <SelectTrigger
          id="origin"
          className="mt-2 h-11 rounded-sm bg-background text-base shadow-none transition-colors hover:border-primary/50 data-[state=open]:border-primary lg:text-sm [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent collisionPadding={12} className="rounded-sm shadow-lg">
          {["All", ...origins].map((country) => (
            <SelectItem
              key={country}
              value={country}
              className="min-h-11 cursor-pointer px-3 pr-9 transition-colors focus:bg-muted focus:text-foreground data-[state=checked]:bg-cream data-[state=checked]:font-medium data-[state=checked]:text-primary lg:min-h-9"
            >
              {country === "All" ? "All origins" : country}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}

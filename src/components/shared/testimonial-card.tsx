import { Star } from "lucide-react";

import { Testimonial } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/lib/utils";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="mb-3 flex gap-0.5 text-success">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
        "{testimonial.quote}"
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar>
          <AvatarImage src={`https://i.pravatar.cc/80?u=${testimonial.avatarSeed}`} alt={testimonial.name} />
          <AvatarFallback>{initials(testimonial.name)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="text-sm font-semibold text-foreground">{testimonial.name}</div>
          <div className="text-xs font-medium text-muted-foreground">{testimonial.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

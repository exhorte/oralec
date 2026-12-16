import type { IconName } from "@/content/types";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

const tailles = {
  sm: { tuile: "size-10 rounded-lg", icone: "size-5" },
  md: { tuile: "size-12 rounded-xl", icone: "size-6" },
  lg: { tuile: "size-14 rounded-xl", icone: "size-7" },
};

const tons = {
  /* Sur fond clair : tuile blanche, liseré gris, icône noire. Neutre. */
  clair: "bg-white text-foreground ring-1 ring-inset ring-border",
  /* Sur bandeau bleu */
  sombre: "bg-white/10 text-white ring-1 ring-inset ring-white/15",
  /* Aplat noir, icône blanche, pour les points d'entrée forts */
  plein: "bg-foreground text-background",
};

/** Icône posée dans une tuile — l'unité visuelle des cartes du site. */
export function IconTile({
  name,
  size = "md",
  tone = "clair",
  className,
}: {
  name: IconName;
  size?: keyof typeof tailles;
  tone?: keyof typeof tons;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        tailles[size].tuile,
        tons[tone],
        className,
      )}
    >
      <Icon name={name} className={tailles[size].icone} />
    </span>
  );
}

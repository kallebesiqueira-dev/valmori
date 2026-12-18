import type { Copy, Lang } from "@/lib/types";
import { de } from "@/lib/copy/de";
import { en } from "@/lib/copy/en";
import { fr } from "@/lib/copy/fr";
import { it } from "@/lib/copy/it";

export const COPY: Record<Lang, Copy> = { it, fr, de, en };

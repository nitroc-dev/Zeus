import type { ProjectSource } from "@/types";
import { hecate } from "./hecate";
import { helios } from "./helios";
import { iris } from "./iris";
import { zeus } from "./zeus";

/** Display order on the site. */
export const projects: ProjectSource[] = [zeus, helios, iris, hecate];

import type { ProjectSource } from "@/types";
import { helios } from "./helios";
import { iris } from "./iris";
import { selene } from "./selene";
import { zeus } from "./zeus";

/** Display order on the site. */
export const projects: ProjectSource[] = [zeus, helios, iris, selene];

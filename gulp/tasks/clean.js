import { deleteAsync } from "del";
import { paths } from "../config/paths.js";

export const clean = () => deleteAsync(paths.dest)
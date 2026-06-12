import gulp from "gulp";

import { paths } from "../config/paths.js";
import { pugTask } from "./pug.js";
import { scssTask } from "./scss.js";
import { tsTask } from "./ts.js";
import { imagesTask } from "./images.js";
import { fontsTask } from "./fonts.js";
import { reload } from "./server.js";

export const watchFiles = (done) => {
    gulp.watch(paths.pug.watch, gulp.series(pugTask, reload));
    gulp.watch(paths.scss.watch, scssTask);
    gulp.watch(paths.ts.watch, gulp.series(tsTask, reload));
    gulp.watch(paths.images.src, gulp.series(imagesTask, reload));
    gulp.watch(paths.fonts.src, gulp.series(fontsTask, reload));

  done();
};
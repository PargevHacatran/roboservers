import gulp from "gulp";
import { clean } from "./gulp/tasks/clean.js"
import { pugTask } from "./gulp/tasks/pug.js";
import { watchFiles } from "./gulp/tasks/watch.js";
import { scssTask } from "./gulp/tasks/scss.js";
import { tsTask } from "./gulp/tasks/ts.js";
import { images } from "./gulp/tasks/images.js";
import { fontsTask } from "./gulp/tasks/fonts.js";
import { server } from "./gulp/tasks/server.js";

export const isProd = process.env.NODE_ENV === "production";

export const dev = gulp.series(
    clean,
    gulp.parallel(
        pugTask,
        scssTask,
        tsTask,
        images,
        fontsTask
    ),
    gulp.parallel(
        watchFiles,
        server
    )
);
export const build = gulp.series(
    clean,
    gulp.parallel(
        pugTask,
        scssTask,
        tsTask,
        images,
        fontsTask
    ),
);

export default dev;
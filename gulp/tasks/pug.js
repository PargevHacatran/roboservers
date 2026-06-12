import gulp from "gulp";
import pug from "gulp-pug";
import plumber from "gulp-plumber";
import notify from "gulp-notify";
import gulpIf from "gulp-if";
import htmlmin from "gulp-htmlmin";

import { paths } from "../config/paths.js";
import { isProd } from "../../gulpfile.js";
import browserSync from "browser-sync";

export const pugTask = () => {
    return gulp.src(paths.pug.src)
        .pipe(plumber({
            errorHandler: notify.onError(error => ({
                title: "PUG ERROR",
                message: error.message
            }))
        }))
        .pipe(pug({
            pretty: !isProd
        }))
        .pipe(gulpIf(isProd, htmlmin({
            collapseWhitespace: true,
            removeComments: true
        })))
        .pipe(gulp.dest(paths.pug.dest))
        .pipe(browserSync.stream());
}

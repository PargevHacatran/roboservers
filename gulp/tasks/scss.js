import gulp from 'gulp';
import * as sass from 'sass';
import gulpSass from 'gulp-sass';
import plumber from 'gulp-plumber';
import notify from 'gulp-notify';
import gulpIf from 'gulp-if';
import sourcemaps from 'gulp-sourcemaps';
import cleanCSS from 'gulp-clean-css';
import autoprefixer from 'gulp-autoprefixer';

import { paths } from "../config/paths.js";
import { isProd } from "../../gulpfile.js";
import { bs } from './server.js';

const sassCompiler = gulpSass(sass);

export const scssTask = () => {
    return gulp.src(paths.scss.src, { sourcemaps: !isProd })
        .pipe(plumber({
            errorHandler: notify.onError(error => ({
                title: "SCSS ERROR",
                message: error.message
            }))
        }))
        .pipe(gulpIf(!isProd, sourcemaps.init()))
        .pipe(sassCompiler({
            outputStyles: "expanded"
        }))
        .pipe(autoprefixer({
            cascade:false
        }))
        .pipe(gulpIf(isProd, cleanCSS({
            level: 2
        })))
        .pipe(gulpIf(!isProd, sourcemaps.write()))
        .pipe(gulp.dest(paths.scss.dest))
        .pipe(bs.stream());
}
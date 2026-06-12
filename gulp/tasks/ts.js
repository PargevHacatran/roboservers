import gulp from 'gulp';
import esbuild from 'gulp-esbuild';
import plumber from 'gulp-plumber';
import notify from 'gulp-notify';

import { paths } from '../config/paths.js';
import { isProd } from '../../gulpfile.js';

export const tsTask = () => {
    return gulp.src(paths.ts.src)
        .pipe(plumber({
            errorHandler: notify.onError(error => ({
                title: "TS ERROR",
                message: error.message
            }))
        }))
        .pipe(esbuild({
            outfile: "main.js",
            bundle: true,
            minify: isProd,
            sourcemap: !isProd,
            target: ["es2018"],
            format: "iife"
        }))
        .pipe(gulp.dest(paths.ts.dest))
}

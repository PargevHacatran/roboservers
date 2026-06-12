import gulp from 'gulp';
import imagemin from 'gulp-imagemin';
import webp from 'gulp-webp';
import avif from 'gulp-avif';
import newer from 'gulp-newer';
import svgmin from 'gulp-svgmin';

import { paths } from '../config/paths.js';

export const imagesTask = () => {
  return gulp.src(paths.images.src)
    .pipe(newer(paths.images.dest))
    .pipe(imagemin())
    .pipe(gulp.dest(paths.images.dest));
};

export const webpTask = () => {
  return gulp.src(paths.images.src)
    .pipe(newer(paths.images.dest))
    .pipe(webp())
    .pipe(gulp.dest(paths.images.dest));
};

export const avifTask = () => {
  return gulp.src(paths.images.src)
    .pipe(newer(paths.images.dest))
    .pipe(avif())
    .pipe(gulp.dest(paths.images.dest));
};

export const svgTask = () => {
  return gulp.src(paths.svg.src)
    .pipe(newer(paths.svg.dest))
    .pipe(svgmin())
    .pipe(gulp.dest(paths.svg.dest));
};

export const images = gulp.parallel(imagesTask, webpTask, avifTask, svgTask);
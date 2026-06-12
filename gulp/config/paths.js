const src = "src";
const dest = "dist";

export const paths = {
    src,
    dest,

    pug: {
        src: `${src}/pug/pages/**/*.pug`,
        watch: `${src}/pug/**/*.pug`,
        dest: dest
    },

    scss: {
        src: `${src}/scss/main.scss`,
        watch: `${src}/scss/**/*.scss`,
        dest: `${dest}/css`
    },

    ts: {
        src: `${src}/ts/main.ts`,
        watch: `${src}/ts/**/*.ts`,
        dest: `${dest}/js`
    },

    images: {
        src: `${src}/sources/images/src/**/*.{jpg,png,jpeg}`,
        dest: `${dest}/images`
    },

    svg: {
        src: `${src}/sources/icons/svg/**/*.svg`,
        dest: `${dest}/svg`
    },

    fonts: {
        src: `${src}/sources/fonts/**/*.{ttf,otf}`,
        dest: `${dest}/fonts`
    },
}
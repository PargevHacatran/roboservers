import gulp from "gulp";
import browserSync from "browser-sync";

const bs = browserSync.create();

export const server = (done) => {
    bs.init({
        server: {
            baseDir: "./dist" // Папка, из которой будут подаваться файлы
        },
        notify: false, // Отключение уведомлений BrowserSync в браузере
        port: 3000
    });

    done()
}

export const reload = (done) => {
    bs.reload();
    done()
}

export { bs }
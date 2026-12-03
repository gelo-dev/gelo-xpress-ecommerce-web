export function cloudImage(url, width) {
    return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`)
}

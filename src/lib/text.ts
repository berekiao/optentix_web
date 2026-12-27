/** Espaces insécables avant la ponctuation double et à l'intérieur des guillemets français. */
export const nbsp = (text: string) => text.replace(/ ([?!:;»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

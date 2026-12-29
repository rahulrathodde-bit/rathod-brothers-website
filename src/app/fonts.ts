import '@fontsource/marcellus/latin.css';
import '@fontsource/marcellus/latin-ext.css';
import '@fontsource/dancing-script/latin-500.css';
import '@fontsource-variable/noto-serif-devanagari/wght.css';
import '@fontsource-variable/noto-serif-kannada/wght.css';
import '@fontsource-variable/anek-latin/wght.css';
import '@fontsource-variable/anek-devanagari/wght.css';
import '@fontsource-variable/anek-kannada/wght.css';

/** The large Hindi and Kannada files, fetched early so text does not jump when they arrive. */
export const scriptFonts: Partial<Record<string, string[]>> = {
  hi: [
    new URL('@fontsource-variable/noto-serif-devanagari/files/noto-serif-devanagari-devanagari-wght-normal.woff2', import.meta.url).toString(),
    new URL('@fontsource-variable/anek-devanagari/files/anek-devanagari-devanagari-wght-normal.woff2', import.meta.url).toString(),
  ],
  kn: [
    new URL('@fontsource-variable/noto-serif-kannada/files/noto-serif-kannada-kannada-wght-normal.woff2', import.meta.url).toString(),
    new URL('@fontsource-variable/anek-kannada/files/anek-kannada-kannada-wght-normal.woff2', import.meta.url).toString(),
  ],
};

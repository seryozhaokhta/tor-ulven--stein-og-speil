// Курсив в данных размечен как *текст*, по типографике книги.
export function splitItalics(text) {
  return text
    .split(/(\*[^*]+\*)/)
    .filter((part) => part !== '')
    .map((part) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), italic: true }
        : { text: part, italic: false }
    );
}

// src/utils/italics.js

// Splits a paragraph into plain and italic segments. Italics are marked in the
// locale JSON as *text*, following the typography of the printed book.
export function splitItalics(text) {
    return text
        .split(/(\*[^*]+\*)/)
        .filter((part) => part !== '')
        .map((part) =>
            part.startsWith('*') && part.endsWith('*') && part.length > 2
                ? { text: part.slice(1, -1), italic: true }
                : { text: part, italic: false }
        );
}

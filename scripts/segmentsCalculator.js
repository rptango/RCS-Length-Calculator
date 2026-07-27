class RCSMessage {
    constructor(text) {
        const splitter = new GraphemeSplitter();
        this.graphemes = splitter.splitGraphemes(text);
        this.characterCount = this.graphemes.length;
        this.byteCount = new TextEncoder().encode(text).length;
        this.limit = 160;
        this.isWithinLimit = this.characterCount <= this.limit;

        this.encodedChars = this.graphemes.map((grapheme, index) => ({
            raw: grapheme,
            bytes: Array.from(new TextEncoder().encode(grapheme)),
            withinLimit: index < this.limit,
            index: index
        }));
    }
}

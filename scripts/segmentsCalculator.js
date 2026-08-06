class RCSMessage {
    constructor(text) {
        const splitter = new GraphemeSplitter();
        this.graphemes = splitter.splitGraphemes(text);
        this.characterCount = this.graphemes.length;
        this.byteCount = new TextEncoder().encode(text).length;
        this.segmentSize = 160;
        this.segmentsCount = this.characterCount === 0 ? 0 : Math.ceil(this.characterCount / this.segmentSize);

        this.encodedChars = this.graphemes.map((grapheme, index) => ({
            raw: grapheme,
            bytes: Array.from(new TextEncoder().encode(grapheme)),
            segmentIndex: Math.floor(index / this.segmentSize),
            index: index
        }));
    }
}

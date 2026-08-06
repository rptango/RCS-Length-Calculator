class BytesViewer {
    constructor(node, segmentTypesCount) {
        this.node = node;
        this.segmentTypesCount = segmentTypesCount;
        this.blockMap = new Map();
        this.selectedBlocks = [];
    }

    createByteBlock(byte, mapKey, segmentType) {
        let block = document.createElement('div');
        block.setAttribute('class', `block ${segmentType}`);
        block.setAttribute('data-key', mapKey);
        this.blockMap.get(mapKey).push(block);

        let span = document.createElement('span');
        span.textContent = '0x' + byte.toString(16).padStart(2, '0').toUpperCase();
        block.appendChild(span);
        return block;
    }

    update(rcsMessage) {
        this.blockMap.clear();
        let newViewer = document.createElement('div');
        newViewer.setAttribute('id', 'bytes-viewer');

        for (const encodedChar of rcsMessage.encodedChars) {
            const mapKey = `char-${encodedChar.index}`;
            const segmentType = `segment-type-${encodedChar.segmentIndex % this.segmentTypesCount}`;
            this.blockMap.set(mapKey, []);
            for (const byte of encodedChar.bytes) {
                newViewer.appendChild(this.createByteBlock(byte, mapKey, segmentType));
            }
        }

        this.node.replaceWith(newViewer);
        this.node = newViewer;
    }

    select(mapKey) {
        this.clearSelection();
        const blocks = this.blockMap.get(mapKey);
        if (blocks) {
            for (let block of blocks) {
                block.classList.add('selected');
                this.selectedBlocks.push(block);
            }
        }
    }

    clearSelection() {
        for (let block of this.selectedBlocks) {
            block.classList.remove('selected');
        }
        this.selectedBlocks.length = 0;
    }
}


class CharViewer {
    constructor(node, segmentTypesCount) {
        this.node = node;
        this.segmentTypesCount = segmentTypesCount;
        this.blockMap = new Map();
        this.selectedBlock = null;
    }

    createCharBlock(encodedChar) {
        const mapKey = `char-${encodedChar.index}`;
        const segmentType = `segment-type-${encodedChar.segmentIndex % this.segmentTypesCount}`;
        let block = document.createElement('div');
        block.setAttribute('class', `block ${segmentType}`);
        block.setAttribute('data-key', mapKey);
        this.blockMap.set(mapKey, block);

        let span = document.createElement('span');
        span.textContent = encodedChar.raw.replace(' ', ' ');
        block.appendChild(span);
        return block;
    }

    update(rcsMessage) {
        this.blockMap.clear();
        let newViewer = document.createElement('div');
        newViewer.setAttribute('id', 'message-viewer');

        for (const encodedChar of rcsMessage.encodedChars) {
            newViewer.appendChild(this.createCharBlock(encodedChar));
        }

        this.node.replaceWith(newViewer);
        this.node = newViewer;
        this.markInvisibleCharacters();
    }

    markInvisibleCharacters() {
        for (let span of this.node.querySelectorAll('span')) {
            if (span.offsetWidth === 0) {
                span.classList.add('invisible');
            }
        }
    }

    select(mapKey) {
        this.clearSelection();
        this.selectedBlock = this.blockMap.get(mapKey);
        if (this.selectedBlock) {
            this.selectedBlock.classList.add('selected');
        }
    }

    clearSelection() {
        if (this.selectedBlock) {
            this.selectedBlock.classList.remove('selected');
        }
        this.selectedBlock = null;
    }
}

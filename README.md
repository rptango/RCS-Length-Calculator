
# Introduction
To support the industry shift from SMS to RCS for Business, carriers have introduced billing models that map certain RCS messages to an SMS-equivalent category. In this model, an RCS for Business message containing up to 160 UTF‑8 bytes is classified as a Basic Message.
When building a Basic Message request, note that the limit is byte-based, not character-based. Standard ASCII characters typically consume 1 byte each, while emojis and many non‑Latin characters can consume 2–4 bytes (or more) per character—reducing how many visible characters fit within the 160‑byte limit.

## License 
See License.md

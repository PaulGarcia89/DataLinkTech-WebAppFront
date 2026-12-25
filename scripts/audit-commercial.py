#!/usr/bin/env python3
"""Audit public HTML text, metadata and structured data for displayed prices."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

PRICE = re.compile(r"\$\s*\d|\b\d[\d,.]*\s*(?:USD|dólares|dollars|/mes|/month)\b|no es para ti si|not for you if", re.I)

class PublicContent(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.hidden = 0
        self.ld = False
        self.items = []
        self.schema = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ('script', 'style'):
            self.hidden += 1
            self.ld = tag == 'script' and attrs.get('type') == 'application/ld+json'
        elif tag == 'meta' and attrs.get('content'):
            self.items.append(attrs['content'])
    def handle_endtag(self, tag):
        if tag in ('script', 'style') and self.hidden:
            self.hidden -= 1
            self.ld = False
    def handle_data(self, data):
        if self.ld:
            self.schema.append(data)
        elif not self.hidden:
            self.items.append(data)

def has_price(value):
    if isinstance(value, dict):
        return any((key.lower() in ('price', 'lowprice', 'highprice') and val not in (None, '')) or has_price(val) for key, val in value.items())
    if isinstance(value, list):
        return any(has_price(item) for item in value)
    return False

pages = list(Path('out').rglob('*.html'))
errors = []
if not pages:
    sys.exit('No exported HTML found; run the build first.')
for path in pages:
    parser = PublicContent()
    parser.feed(path.read_text(encoding='utf-8'))
    text = ' '.join(parser.items)
    for match in PRICE.finditer(text):
        errors.append(f'{path}: {text[max(0, match.start()-40):match.end()+40]}')
    for raw in parser.schema:
        try:
            if has_price(json.loads(raw)):
                errors.append(f'{path}: price found in structured data')
        except json.JSONDecodeError:
            errors.append(f'{path}: invalid structured data')
print(json.dumps({'pages': len(pages), 'errors': errors}, ensure_ascii=False, indent=2))
sys.exit(bool(errors))

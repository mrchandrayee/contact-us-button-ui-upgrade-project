# Contact Us Button UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded **CONTACT US BUTTON UI UPGRADE** video.

## Recreated UI

- Bright blue page title and HTML | CSS | JS subtitle.
- Basic Contact Us button: compact blue rounded rectangle, white label and right arrow.
- Premium Contact Us button: glossy indigo/purple gradient, inset highlight, raised shadow, phone icon tile and Contact Us label.
- Premium hover lift and pressed state.
- Responsive layout.
- Both buttons respond to clicks and show a small demo status message.

## Readable code transcribed from the video

### HTML snippet shown

```html
<section class="button-card premium-card">
  <button class="premium-btn">
    <span class="premium-icon">
      <i data-lucide="phone"></i>
    </span>
    <span class="premium-text">
      Contact Us
    </span>
  </button>
</section>
```

### CSS properties visible in the video

```css
.premium-btn {
  background: linear-gradient(145deg,
    #818cf8 0%, #6366f1 45%, #4f46e5 100%);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow:
    inset 0 2px 3px rgba(255, 255, 255, 0.35),
    inset 0 -3px 5px rgba(49, 46, 129, 0.25),
    0 7px 8px #3730a3,
    0 12px 20px rgba(79, 70, 229, 0.22);
  transition: all 0.25s ease;
}

.premium-btn:hover {
  transform: translateY(-5px);
  filter: saturate(1.12) brightness(1.04);
}
```

The code panel also displays `.premium-btn:before`, `.premium-icon`, and `.premium-btn:active` rules. The project implements the visible design and those interactions. The video does not provide sufficiently legible text for every original source line, so remaining code is reconstructed; this is not a byte-for-byte extraction of the creator's complete original source.

## Connect a real contact destination

The video demonstrates button styling, not a destination or backend. The click handler in this demo shows a status message. To make it contact a real business, replace the button with an anchor to your own `tel:`, `mailto:`, WhatsApp URL, or contact page, or connect it to your form.

## Run locally

No dependencies required. Extract the ZIP and open `index.html` in a modern browser.

Optional server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```text
contact-us-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

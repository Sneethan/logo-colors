# Logo Color Guessing Game

A fun, interactive web game where players guess famous company logos based only on their predominant colors!

## Features

- **Multiple Categories**: Choose from different logo types:
  - All Logos (mixed)
  - Tech Companies
  - Fast Food
  - Retail Brands
  - Automotive

- **Score Tracking**: Keep track of your score and current streak
- **Visual Feedback**: See the actual logo after guessing
- **Shareable Cards**: Create beautiful cards to share your achievements
- **Responsive Design**: Works great on desktop and mobile devices

## How to Play

1. Open `index.html` in your web browser
2. Select a category (or play with all logos)
3. Look at the color boxes displayed
4. Type the company name in the input field
5. Hit Submit or press Enter
6. If correct, you'll see the logo and can share your result!
7. If incorrect, try again or skip to the next logo

## Scoring

- **+10 points** for each correct guess
- **Streak counter** tracks consecutive correct answers
- Skipping or getting it wrong resets your streak

## Technologies Used

- HTML5
- CSS3 (with modern gradients and flexbox)
- Vanilla JavaScript (no frameworks)

## Browser Compatibility

Works in all modern browsers that support ES6+ JavaScript:
- Chrome/Edge 60+
- Firefox 55+
- Safari 11+

## Adding More Logos

To add more logos, edit `logos.js` and add entries to the `LOGOS` array:

```javascript
{
    name: 'Company Name',
    colors: ['#HEX1', '#HEX2', '#HEX3'],
    category: 'tech', // or 'food', 'retail', 'auto'
    logoUrl: 'URL_TO_LOGO_IMAGE',
    alternatives: ['alt1', 'alt2'] // optional alternative names
}
```

## License

This is a demonstration project. Logo trademarks belong to their respective owners.

# Palindrome Checker

A simple web application that checks if a given text is a palindrome. Built as part of the FreeCodeCamp JavaScript Algorithms and Data Structures certification.

## What is a Palindrome?

A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward and backward. Examples include "racecar", "A man a plan a canal Panama", and "Madam".

## Features

- **Input Validation**: Alerts user if no input is provided
- **Case Insensitive**: Handles uppercase and lowercase letters
- **Ignores Special Characters**: Spaces, punctuation, and special characters are ignored during palindrome checking
- **Real-time Results**: Displays results immediately after clicking the check button
- **Responsive Design**: Works on desktop and mobile devices

## How It Works

1. Enter any text in the input field
2. Click the "Check" button
3. The app will display whether your input is a palindrome or not

The checker ignores:
- Spaces
- Punctuation marks
- Special characters
- Letter case

## Technologies Used

- **HTML5**: Structure and markup
- **CSS3**: Styling and responsive design
- **JavaScript**: Palindrome checking logic and DOM manipulation

## Test Cases Covered

- Single letters (e.g., "A")
- Simple words (e.g., "eye", "nope")
- Phrases with spaces (e.g., "race car")
- Complex phrases with punctuation (e.g., "A man, a plan, a canal. Panama")
- Mixed alphanumeric strings
- Special characters and symbols

## Live Demo

[View Live Demo](#) <!-- Add your GitHub Pages or deployment link here -->

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/palindrome-checker.git
   ```

2. Navigate to the project directory:
   ```bash
   cd palindrome-checker
   ```

3. Open `index.html` in your web browser

## Project Structure

```
palindrome-checker/
│
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## Contributing

This is a learning project, but feel free to fork it and make improvements!

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [FreeCodeCamp](https://www.freecodecamp.org/) for the project requirements and learning platform
- Inspired by the classic computer science palindrome problem
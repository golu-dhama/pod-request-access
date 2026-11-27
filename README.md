
# Frontend Mentor - Pod Request Access Landing Page

This is a solution to the [Pod Request Access Landing Page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pod-request-access-landing-page-eyTmdkLSG).

The primary goal of this project was to develop a deeper understanding of frontend architecture, CSS layout behavior, responsive design, JavaScript form validation, accessibility, and web performance optimization.

## Table of Contents

- [Frontend Mentor - Pod Request Access Landing Page](#frontend-mentor---pod-request-access-landing-page)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
    - [The Challenge](#the-challenge)
    - [Features](#features)
    - [Responsive Design Showcase](#responsive-design-showcase)
    - [Links](#links)
  - [My Process](#my-process)
    - [Built With](#built-with)
    - [What I Learned](#what-i-learned)
      - [HTML](#html)
      - [CSS](#css)
      - [JavaScript](#javascript)
      - [Accessibility](#accessibility)
      - [Web Performance](#web-performance)
    - [Challenges Faced](#challenges-faced)
      - [Responsive Layout](#responsive-layout)
      - [Horizontal Overflow](#horizontal-overflow)
      - [Form Validation and Accessibility](#form-validation-and-accessibility)
      - [Performance Bottlenecks](#performance-bottlenecks)
      - [SEO and Browser Errors](#seo-and-browser-errors)
    - [Performance Optimization](#performance-optimization)
    - [Lighthouse Results](#lighthouse-results)
    - [Testing](#testing)
      - [Functional Testing](#functional-testing)
      - [Automated Accessibility Testing](#automated-accessibility-testing)
      - [Keyboard Accessibility Testing](#keyboard-accessibility-testing)
      - [Screen Reader Testing](#screen-reader-testing)
    - [Continued Development](#continued-development)
    - [Useful Resources](#useful-resources)
    - [AI Collaboration](#ai-collaboration)
  - [Project Status](#project-status)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

Users should be able to:

- View the optimal layout according to their device's screen size.
- See hover states for interactive elements.
- Receive the error message "Oops! Please add your email" when the email field is empty.
- Receive the error message "Oops! Please check your email" when the email address is invalid.

### Features

- Responsive desktop, tablet, and mobile layouts.
- Overlapping content and image containers.
- Mobile background image with a dark overlay.
- Responsive typography and spacing.
- Device-specific image selection using the HTML picture element.
- Optimized WebP image assets.
- Self-hosted Chivo variable WOFF2 font.
- Font preloading and font-display optimization.
- Custom JavaScript email validation.
- Dynamic error messages and validation feedback.
- Automatic error clearing when the user edits the input.
- Keyboard-based form submission.
- Persistent and accessible email input label.
- Visible keyboard focus indicators.
- Accessible validation announcements using ARIA live regions.
- Reduced-motion support.
- Forced-colors mode support.
- SEO metadata and favicon configuration.

### Responsive Design Showcase

<table>
  <tr>
    <th>Desktop</th>
    <th>Tablet</th>
    <th>Mobile</th>
  </tr>
  <tr>
    <td>
      <img src="./screenshots/desktop-preview.png" width="480" alt="Desktop layout preview">
    </td>
    <td>
      <img src="./screenshots/tablet-preview.png" width="225" alt="Tablet layout preview">
    </td>
    <td>
      <img src="./screenshots/mobile-preview.png" width="139" alt="Mobile layout preview">
    </td>
  </tr>
</table>

These development previews were captured before the final accessibility and image optimization updates. The current implementation includes additional refinements.

### Links

- [Frontend Mentor Solution](https://www.frontendmentor.io/solutions/pod-landing-page-css-flexbox-accessible-forms-and-webp-f5S98YdEiv)
- [Live Website](https://golu-dhama.github.io/pod-request-access/)
- [GitHub Repository](https://github.com/golu-dhama/pod-request-access)

## My Process

### Built With

- Semantic HTML5
- CSS3
- CSS Custom Properties
- CSS Flexbox
- CSS Media Queries
- Vanilla JavaScript
- Self-hosted Chivo variable WOFF2 font
- Responsive images using the HTML picture element
- WebP image format
- Desktop-first responsive workflow

Development and testing tools:

- Visual Studio Code
- Live Server
- Chrome DevTools
- Lighthouse
- axe DevTools
- Windows Narrator

### What I Learned

Throughout this project, I focused on understanding how HTML, CSS, and JavaScript work together rather than simply reproducing the visual design.

#### HTML

- Parent-child relationships
- Semantic document structure
- Form structure and input attributes
- Accessible form labels
- ARIA attributes
- Responsive image selection
- Resource preloading
- Deferred JavaScript execution
- SEO metadata
- Favicon configuration

#### CSS

- Relative and absolute positioning
- Containing blocks
- Overlapping elements
- Z-index and stacking contexts
- Percentage-based dimensions
- Definite and indefinite sizing
- Flexbox main axis and cross axis
- Flexbox alignment and visual reordering
- Flex item shrinking and minimum sizing
- Image sizing using object-fit
- Inline image baseline spacing
- Responsive typography using clamp()
- CSS custom properties
- Pseudo-elements and background overlays
- Responsive layouts using media queries
- Self-hosted fonts using @font-face
- Keyboard focus styling

#### JavaScript

- DOM element selection
- Event listeners
- Form submission events
- Preventing default form behavior
- HTML Constraint Validation API
- Dynamic text content
- Managing validation errors
- Updating ARIA attributes dynamically
- Providing accessible validation feedback

#### Accessibility

- Semantic HTML and landmark regions
- Accessible form controls
- Persistent input labels
- Meaningful alternative text
- Decorative image handling
- Keyboard navigation
- Visible focus indicators
- Color contrast
- ARIA live regions
- Basic screen reader usage
- Limitations of automated accessibility testing

#### Web Performance

- Understanding render-blocking resources
- External network dependencies
- Self-hosting variable fonts
- WOFF2 font delivery
- Responsive image selection
- WebP image compression
- Resource loading priorities
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- Lighthouse performance analysis

### Challenges Faced

#### Responsive Layout

The most challenging part was maintaining the overlapping relationship between the content panel and the host image across different screen sizes.

The mobile layout required a different strategy, including a full-page background image, a dark overlay, transparent content, vertically stacked form controls, and repositioned platform logos.

#### Horizontal Overflow

During mobile testing, I encountered content clipping caused by viewport scaling and additional horizontal overflow from the platform logos.

I used Chrome DevTools and JavaScript-based viewport measurements to investigate the issue. The logo layout was refined using Flexbox shrinking and minimum-width properties instead of hiding the overflow.

#### Form Validation and Accessibility

I implemented custom email validation while retaining native keyboard submission behavior.

The form was later refined with a persistent label, visible focus indicators, ARIA live regions, and validation feedback to improve accessibility.

#### Performance Bottlenecks

The initial mobile Lighthouse performance score was 93.

Lighthouse identified external Google Fonts requests as a major render-blocking resource. I replaced the external font dependency with a locally hosted Chivo variable WOFF2 font.

The mobile performance score improved to 99.

Responsive WebP images were then introduced to reduce unnecessary image downloads and deliver device-specific assets.

The subsequent mobile Lighthouse audit achieved a performance score of 100.

#### SEO and Browser Errors

The initial desktop audit identified a missing meta description and a favicon-related 404 error.

Adding a descriptive meta tag and correctly linking the provided favicon resolved these issues.

### Performance Optimization

The following optimizations were implemented:

| Optimization | Purpose |
| --- | --- |
| Self-hosted Chivo font | Remove external font requests |
| Variable WOFF2 font | Support multiple font weights with one file |
| Font preloading | Improve font discovery and loading |
| Font-display swap | Allow text rendering while the font loads |
| WebP images | Reduce image download size |
| HTML picture element | Load device-appropriate images |
| Fetch priority | Prioritize the host image |
| Deferred JavaScript | Avoid blocking HTML parsing |

Mobile performance improvement:

| Development Stage | Lighthouse Performance |
| --- | ---: |
| Initial implementation | 93 |
| Self-hosted font optimization | 99 |
| Responsive WebP image optimization | 100 |

### Lighthouse Results

The following scores were recorded during local Chrome Lighthouse testing:

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

The desktop scores were recorded before the final font and image optimizations, while the mobile scores were recorded after those optimizations.

Lighthouse scores may vary depending on the browser, device, network conditions, and hosting environment.

### Testing

#### Functional Testing

The following tests passed during the original JavaScript validation testing phase:

| Test Case | Result |
| --- | --- |
| Empty email validation | Passed |
| Invalid email validation | Passed |
| Valid email validation | Passed |
| Submit button interaction | Passed |
| Enter key submission | Passed |
| Error message styling | Passed |
| Automatic error clearing | Passed |
| Mobile form validation | Passed |

The mobile layout and form behavior were also tested on a physical mobile device using Live Server over a local network.

#### Automated Accessibility Testing

An accessibility audit was performed using axe DevTools with WCAG 2.1 AA rules and additional best-practice checks enabled.

| Severity | Detected Issues |
| --- | ---: |
| Critical | 0 |
| Serious | 0 |
| Moderate | 0 |
| Minor | 0 |
| Total | 0 |

#### Keyboard Accessibility Testing

| Test Case | Result |
| --- | --- |
| Tab navigation to email input | Passed |
| Tab navigation to submit button | Passed |
| Reverse navigation using Shift + Tab | Passed |
| Form submission using Enter | Passed |
| Button activation using Space | Passed |

#### Screen Reader Testing

A basic screen reader check was performed using Windows Narrator.

Comprehensive screen reader testing, cross-browser verification, and full WCAG conformance assessment remain areas for further development.

Automated accessibility scores and zero detected violations do not guarantee complete accessibility compliance.

### Continued Development

In future projects, I want to improve my understanding of:

- Advanced responsive layout techniques
- CSS architecture and maintainability
- JavaScript DOM manipulation
- Browser rendering behavior
- Automated frontend testing
- Comprehensive screen reader testing
- Cross-browser compatibility
- Advanced web performance optimization
- Systematic debugging techniques

### Useful Resources

- [MDN Web Docs](https://developer.mozilla.org/) - HTML, CSS, and JavaScript reference.
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/) - Browser debugging and responsive testing.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/) - Performance, accessibility, best practices, and SEO auditing.
- [axe-core](https://github.com/dequelabs/axe-core) - Automated accessibility testing.
- [Fontsource](https://fontsource.org/) - Self-hosted font resources.
- [Web.dev](https://web.dev/) - Web performance and accessibility guidance.
- [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) - Web accessibility guidelines.

### AI Collaboration

I used ChatGPT as a learning and development assistant throughout this project.

AI assistance included:

- Understanding HTML document structure.
- Exploring CSS layout concepts through visual explanations and interactive examples.
- Debugging positioning, sizing, and alignment issues.
- Understanding Flexbox behavior.
- Refining responsive desktop, tablet, and mobile layouts.
- Reviewing and refining HTML and CSS.
- Generating and explaining JavaScript form validation.
- Reviewing accessibility-related implementation details.
- Investigating Lighthouse performance bottlenecks.
- Configuring self-hosted fonts and responsive images.
- Optimizing image assets.
- Preparing testing checklists.
- Refining project documentation.

Interactive explanations helped me understand the reasoning behind layout decisions. However, AI-generated suggestions sometimes required corrections and browser testing to resolve layout issues.

I manually implemented changes, tested the website, investigated browser reports, and verified the results throughout the development process.

My focus was not only on completing the challenge but also on developing practical frontend problem-solving skills.

## Project Status

- HTML structure implemented.
- Responsive CSS layouts implemented.
- JavaScript email validation implemented.
- Accessibility improvements implemented.
- Self-hosted font optimization implemented.
- Responsive WebP images implemented.
- Desktop and mobile Lighthouse scores of 100 recorded across all four tested categories.
- Zero automated accessibility issues detected by axe DevTools.
- All five planned keyboard navigation tests passed.

This project is a frontend implementation. Actual email registration and backend integration are outside its current scope.

## Author

- GitHub - [golu-dhama](https://github.com/golu-dhama)

## Acknowledgments

- Frontend Mentor for providing the design challenge.
- ChatGPT for technical explanations, implementation assistance, debugging, and code refinement.
- The Chivo font contributors. The self-hosted font is distributed under the SIL Open Font License 1.1, included in `assets/fonts/LICENSE`.

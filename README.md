# Frontend Mentor - FAQ accordion solution

- I have completed the challenge [FAQ accordion challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz). This took me 2 days to build the project. For something symbol like hide/show answer is not complicated to build and that's why it is fast to build. If there's anything wrong with launching the project then you can feel free to let me know about it. Thank you.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- Hide/Show the answer to a question when the question is clicked
- Navigate the questions and hide/show answers using keyboard navigation alone
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop view 1](./Screenshot1-Desktop.png)
![Desktop view 2](./Screenshot2-Desktop.png)
![Mobile view 1](./Screenshot1-Mobile.png)
![Mobile view 2](./Screenshot2-Mobile.png)


### Links

- Solution URL: [Solution Page](https://github.com/nottohave/Faq-accordion-main)
- Live Site URL: [Live Site Page](https://nottohave.github.io/Faq-accordion-main/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned


To see how you can add code snippets, see below:

```html
<!-- Make a question and a button, then add the answer p in a section into the page then repeat it as many
questions are needed. 
  Focus user can use keyboard to focus on each question and press enter to show the answers.
-->
    <h3 class="question">
      <div class="question-content">
        What is Frontend Mentor, and how will it help me?
      </div>
      <button class="accordion-button" aria-haspopup="true" aria-expanded="false">
        <!-- <img src="./assets/images/icon-minus.svg" class="imgAnswer"> -->
      </button>
    </h3>
```
```css
/* This section of css help me to put two images on the background of the body
no-repeat to display one background. 
  A background image for mobile and a same but bigger background applied to tablet mode.
 */
    body {
        background-color: var(--purple-100);
        background-image: url('./assets/images/background-pattern-mobile.svg');
        background-repeat: no-repeat;
        background-position: top center;

```
```js
// This for each loop pass two parameters, I use this loop to add event listener to button
// Then validating when each button is pressed, Show / hide the answer section
// User can navigate to independent questions 
h3.forEach((question, number) => {
    answers[number].style.display = "none"
      question.addEventListener("click", () => {

```

If you want more help with writing markdown, we'd recommend checking out [The Markdown Guide](https://www.markdownguide.org/) to learn more.


### Continued development

- Any suggestion for continue development? Let me know.

### Useful resources

- [MDN](https://developer.mozilla.org/en-US/) - Used this for background image and background properties. Test and run two backgrounds on their tester then use it on the project.


## Author

- Frontend Mentor - [@nottohave](https://www.frontendmentor.io/profile/nottohave)

## Acknowledgments

Thank you Frontend mentor and the internet for this section.
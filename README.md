# Lab-9.2: Props and State
**Author:** Jameka Haggins 
---

## Reflection Questions
1. How did you handle state updates when the text changed?
2. What considerations did you make when calculating reading time?
3. How did you ensure the UI remained responsive during rapid text input?
4. What challenges did you face when implementing the statistics calculations?
---

I handled the state by lifting it up to the `CharacterCounter` parent component. Whenever a user types in the `TextInput` box, it triggers an `onChange` event. I passed a callback function (`onTextChange`) down to the input so that every time a key is pressed, the new text is sent back up to the parent and saved using `useState`. From there, the parent component automatically recalculates the counts and pushes the updated numbers down to the `StatsDisplay`. It's not pretty, but it works!

I wanted the reading time to feel realistic, so I used a standard average reading speed (usually around 200 words per minute). The biggest thing I had to account for was avoiding infinity or weird decimals (who likes weird decimals, I don't) when the box is empty. I made sure to use a simple formula: `wordCount / 200`. I also rounded the result to the nearest minute so it didn't show a long string of unnecessary decimal points to the user.

React is pretty fast on its own, but to keep things smooth, I made sure that the statistics calculations were lean. Since I wasn't doing anything heavy like API calls, the real-time updates felt instant. I also ensured the textarea was a controlled component so there wasn't a lag between the user typing and the characters appearing on the screen. For a workplace app, this instant feedback is huge for a writer’s flow.

The main challenge was accurately counting words, because I had no idea where to even start for that...google is your friend. If you just split a string by spaces (.split(' ')), you end up with an extra word if the user hits Enter or adds extra spaces between words. I had to use a Regular Expression (regex) to filter out those empty strings and white space. It was a small detail, but it made the difference between the word count being "technically right" and "actually helpful."


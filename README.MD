
Bug 1: Study Button Syntax

- Problem: Clicking Study displayed a red error screen instead of flashcards.
- Cause: A missing bracket or parenthesis caused a syntax error.
- Solution: I followed the browser error message, located the issue, added the missing closing ) at the end of a function, and tested the Study button successfully.


Bug 2: React Home Component 
- Problem: One issue I ran into was React not being able to find my Home component, which caused my tests to fail.
- Cause: There was an issue with how the Home component was being imported in my project.
- Solution: I went back through my folders and checked my import paths to figure out what was wrong.


Post-submission reflection
1. While building my Flashcard-o-matic project, I worked on creating React components for adding, editing, deleting, and studying flashcards. I used React Router to handle navigation between pages and React hooks like useState and useParams to manage data and access route parameters. When I ran into errors, I checked my component imports, file paths, and application logic to troubleshoot the issues. I also used AI for guidance when needed and ran tests to make sure the features were working correctly. Overall, this project helped me better understand React, routing, state management, and debugging.

2. I started by reading through the project requirements and breaking everything down into smaller tasks. I worked on the React components for creating decks, adding and editing cards, and studying flashcards. I used React Router for navigation and hooks like useState and useParams to handle state and route parameters. As I completed each feature, I tested it, checked for errors, and made adjustments when needed. I also used AI to help understand issues I got stuck on.

3. One key technical decision I made was using React Router to handle navigation between the different pages of my Flashcard project. I used routes for creating decks, editing cards, and studying flashcards instead of putting everything on one page. This helped keep my components organized and made the app easier to navigate.

4. I went with React Router because it was easier to keep each feature on its own page instead of having everything in one component. It kept my code more organized and made it easier to move between the different parts of the app.

5. One area I want to get better at is debugging React code. I understand what I want my code to do, but sometimes I struggle to figure out why something isn't working. I want to get better at finding and fixing errors quicker and more efficiently.


 AI disclosure
Yes, I used Microsoft Copilot and Claude to help understand React, troubleshoot errors, and get coding guidance when I got stuck.



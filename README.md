# Entity Zoo

## Overview

A web app managing a zoo. The zoo contains elephants, chameleons, zebras and cats. Each animal resides in a specific location in the zoo (compound, forest, etc.).

Common types are in `shared/types.ts` file (you can change/add types as needed for task).

### Database

Zoo should be maintained in an SQLite db file. Assume for the exercise sake the DB server is remote and can take time to respond.

Example zoo data is at `example/*.json`.

Create 2 tables: `animals` and `locations`. Each animal should have reference to a location (invent your reference, it's not described in the example data. update `types.ts` accordingly).
Integrate to code using ORM method of your choice.

### Instructions

- **First read all the tasks.**
- Feel free to ask if something is unclear. If you're stuck, it's better to ask for help than to waste time on that part.
- Basic code exists for client/server, but you can create your own from scratch.
- You can use Google/AI. **Don't copy/paste the entire questions to AI! Use AI only for guidance and atomic code questions**. We will ask about your knowledge of the code.

**_This test was created by Magos Systems. Do not distribute without explicit permission of Magos Systems._**

## Tasks

After completing each task, you will be asked about your code and your decisions.

### Task 1: Populate SQLite db file

Create a script that reads the examples and populates a local SQLite db.

Add connections between tables (animal -> location).

### Task 2: Show animals

On client, render animals as cards on page.

Each animal card must include:

- **Title**: The animal’s name along with its icon.
  - The icon should be loaded from the public folder (SVG file).
  - Apply the animal’s color to the SVG.
- **Properties**: Display the animal’s age and special attribute (e.g., trunk, souls, etc.).

UI Expectations:

- Cards should be visually distinct and well-structured.
- Use pagination to support large number of animals.
- Add filtering to a specific animal type. <---->
- Use clear typography and spacing for readability.
- (optional) Apply basic styling to make the UI presentable (borders, padding, hover effects, etc.). 1/2

### Task 3: Delete animal

Add "X" to the top right side of an animal's card. If clicked, user is asked "Are you sure?".
If he okays it, animal is deleted from DB.

### Task 4: Change animal location

Write location as dropdown, and allow user to select a different location for an animal.

### Task 5: Mood

Introduce internal state for each animal: `hunger` (0–100) and `mood` (`happy`, `neutral`, `grumpy`).
These values should be shown on client side and updated in real time.

Behavior:

- Hunger increases by 1 every second.
- Add a "Feed" button for animal.
  - When clicked, a feed request is sent to server, where it waits 5 seconds. After which, hunger changes to 0.
  - During feed, animal hunger change stops and it becomes disabled.
  - Multiple animals can be fed at the same time.
- Mood is derived from the current hunger value:
  - 0–30: happy
  - 31–70: neutral
  - 71–100: grumpy
- If hunger reaches 100 animal is considered dead, and Feed button is disabled.
  Color scheme and/or card text should show this state.

Requirements:

- _Use a custom React hook(s)_ to manage the hunger/mood logic for the animals.
- Animal’s mood/hunger must be updated in realtime on screen. Visually reflect the mood by applying different color schemes to the animal card.
- Support multiple clients trying to feed at the same time.

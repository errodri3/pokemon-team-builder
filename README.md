# Web Development Project 7 - _Pokemon Team Builder_

Submitted by: **Evelyn Rodrigez**

This web app: **A Pokémon Team Builder that lets users create and manage their own custom Pokémon team. Users can add Pokémon with a name, type, speed, specialty, and category, then view their full team in a gallery with real Pokémon sprites fetched from PokéAPI.The gallery also shows team stats and a Battle Power score that changes the look of the page based on how strong your team is!**

Time spent: **6** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The web app contains a page that features a create form to add a new crewmate**
  - Users can name the crewmate
  - Users can set the crewmate’s attributes by clicking on one of several values
- [x] **The web app includes a summary page of all the user’s added crewmatese**
  - The web app contains a summary page dedicated to displaying all the crewmates the user has made so far
  - The summary page is sorted by creation date such that the most recently created crewmates appear at the top
- [x] **A previously created crewmate can be updated from the list of crewmates in the summary page**
  - Each crewmate has an edit button that will take users to an update form for the relevant crewmate
  - Users can see the current attributes of their crewmate on the update form
  - After editing the crewmate's attribute values using the form, the user can immediately see those changes reflected in the update form and on the summary page
- [x] **A previously created crewmate can be deleted from the crewmate list**
  - Using the edit form detailed in the previous _crewmates can be updated_ feature, there is a button that allows users to delete that crewmate
  - After deleting a crewmate, the crewmate should no longer be visible in the summary page
  - [x] **Each crewmate has a direct, unique URL link to an info page about them**
    - Clicking on a crewmate in the summary page navigates to a detail page for that crewmate
    - The detail page contains extra information about the crewmate not included in the summary page
    - Users can navigate to to the edit form from the detail page

The following **optional** features are implemented:

- [x] A Pokémon can be given a category upon creation which restricts their type options
  - Categories include Starter, Legendary, Common, and Pseudo-Legendary
  - User can choose a `category` option to describe their Pokémon before any attributes are specified
  - Based on the category value, users are allowed to access only a subset of the possible types
- [x] A section of the summary page displays summary statistics about a user's team
  - Shows total Pokémon count, average speed, most common type, and most common specialty
  - Includes a visual type breakdown bar chart showing the percent of the team with each type
- [x] The summary page displays a custom "Battle Power" metric which changes the look of the Pokémon list
  - Battle Power is calculated based on average team speed, attack specialists, and number of Legendaries
  - The gallery changes color and displays a different banner based on the tier: Beginner, Decent, Elite, or Legendary

The following **additional** features are implemented:

- [x] Real Pokémon sprites are automatically fetched from PokéAPI based on the Pokémon's name
- [x] Each Pokémon card has a colored border that matches their type (e.g. yellow for Electric, red for Fire)
- [x] The detail page shows the official Pokémon artwork and a fun speed message based on the Pokémon's speed stat
- [x] Pokéball-themed sidebar with a classic red and white color scheme

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://github.com/user-attachments/assets/084b77df-f4a6-41ae-a64c-7c7cb7d0653f' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->

GIF created with [ScreenToGif](https://www.screentogif.com/) for Windows

<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Describe any challenges encountered while building the app.

The biggest challenge was learning how to use Supabase for the first time and connecting it to a React app. Another challenge was understanding how useEffect and useState work together, especially when fetching data from both Supabase and the PokéAPI at the same time.

## License

    Copyright 2026 Evelyn Rodriguez

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.

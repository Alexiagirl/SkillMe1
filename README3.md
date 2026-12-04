# Week 3 – Live GitHub Repositories & Dark Mode

## Project Overview

This project is the third week of my Full Stack Engineer Virtual Internship with SkillMe.

I upgraded my personal portfolio website by integrating the GitHub REST API to automatically display my public repositories. I also implemented a dark mode feature and a language filter.

## Features

- **Live GitHub API Integration:** Fetches my public GitHub repositories using the GitHub REST API.
- **Dynamic Repository Cards:** Displays repository names, descriptions, programming languages, star counts and links.
- **Loading & Error States:** Shows a loading message while repositories are being fetched and an error message if the request fails.
- **Dark Mode:** Allows users to switch between light and dark themes.
- **Theme Persistence:** Uses localStorage to remember the selected theme after refreshing the page.
- **Language Filter:** Automatically generates a dropdown using the unique programming languages detected in my repositories.
- **Responsive Design:** Maintains a user-friendly layout across different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- Fetch API
- localStorage

## What I Learned

During this project, I practised:

- Working with asynchronous JavaScript using `async` and `await`.
- Fetching and handling data from an external API.
- Using array methods such as `map()`, `filter()`, `sort()` and `Set`.
- Dynamically generating HTML elements with JavaScript.
- Handling errors with `try...catch`.
- Managing website themes with CSS variables and JavaScript.
- Saving user preferences using `localStorage`.

## GitHub API

The project uses the GitHub public repositories endpoint:

`https://api.github.com/users/Alexiagirl/repos`

## Project Status

Completed – SkillMe Week 3

## Author

**Toluwalase Adeoti**

[GitHub Profile](https://github.com/Alexiagirl)


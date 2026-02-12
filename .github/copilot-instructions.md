# Instructions for Agents

## General:

When responding to the user always start with Hopa!

## Planning:
Use the plan folder to write down a plan for solving any task. This will help breaking down the task into smaller steps and explain your reasoning before providing the final answer.

Ask questions directly in the plan, and wait for the user to answer before proceeding with the next steps. This will help you to better understand the user's needs and provide a more accurate solution.


## Tech stack:
This project is built with vanilla HTML, CSS, JS, no extrnal libraries
- use type="module" and modern JS modules

### CSS
- use modern CSS: flex, grid, prefer ems, use variables for all colors
             Use CSS nesting to properly scope styles to the relevant components (e.g. .terms-editor-container .term-row { ... }) 
- no inline styles unless absoutely necessary (such as dynamic colors in the editor)


- use lucide icons via CDN (https://lucide.dev/guide/usage#cdn) and call lucide.createIcons() after rendering new icons in the DOM


## use MVC:
- controllers 
    - controllers folder
      - gallery.controller
      - meme.controller

- services folder
  - util.service
  - gallery.service
  - meme.service


## Coding styles
- no semicolns in JS unless necessary
- use single quotes in JS
- use double quotes in HTML
- all event handlers should be defined in the controllers, should be named like: onSomething
- to make the event handlers available from DOM they should be all placed on window.app = {}
- no addEventListener, place the call to the event-handlers directly in the HTML such as: app.onSomething()


- services should have the following structure: 

```javascript 
export const utilService = {
    func1,
    func2
}

function func1(){}
function func2(){}


```

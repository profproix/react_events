## Lab 2: Events

### Learning Goals

- Use events to update application state
- Use conditional rendering to show or hide sections of the UI based on state

## React Hooks and useState

As mentioned in the last lab, one of the most commonly used hooks is `useState`, which allows you to manage local component state. State is an object (or value) that holds information about the component. When state changes, React re-renders the component to reflect those updates.

A reminder the `useState` hook returns two things:

- The current state value
- A setter function to update that state

By convention, the setter function starts with `set` followed by the name of the state variable. For example, if your state is `books`, the setter would be `setBooks`.

```
import {data} from "./data/data.js"
import {useState} from "react";
import BookContainer from "./components/BookContainer"


function App() {
  const [books, setBooks] = useState([data])

  return (
    <div className="App">
      <BookContainer  books={books}/>
    </div>
  );
}

export default App;

```

## Component Lifecycle

Lets take another look at our component lifecycle:

- **Mounting**: When the component is added to the DOM for the first time.
- **Updating**: When the component is already in the DOM and re-renders in response to changes in props or **state**.
- **Unmounting**: When the component is removed from the DOM.

Updating a component is triggered when you call the state setter function from useState.
Calling the setter first updates the state value in memory, and then React re-renders the component so the UI reflects the new state.

```
// When we call the state setter function, we pass it the updated value.
// React updates the state, then re-renders the component with that new value.
// For example: if the component originally rendered with 4 books and we update
// the state to include a 5th book, the state variable changes from 4 to 5.
// React then re-renders the component and passes down the updated state.

setBooks(updatedState)


```

What triggers the setter function?

Events

## React Events

Events are actions in the browser that your code can respond to—such as clicking a mouse, submitting a form, or pressing a key.

In vanilla JavaScript, you use event listeners to detect these actions and run code in response.

Since we jumped straight into React, we skipped over manual event listeners and direct DOM manipulation. React handles that behind the scenes using Synthetic Events.

A Synthetic Event is React’s cross-browser wrapper around the browser’s real event. It gives you a consistent, React-friendly interface and lets you use events to trigger changes in state without worrying about browser differences.

Note: Events don’t have to be tied to state, and state doesn’t have to be tied to events but in practice they often work together.

```
import { useState } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);
  return (
    // This is a ternary expression—a shorthand for an if/else statement.
    // The condition before the ? is checked (e.g., if isDark).
    // The code immediately after the ? runs when the condition is true.
    // The code after the : runs when the condition is false.
    // You might also see the && operator used in situations like this for simple “if true, then show” checks.
    // In our example, this means:
    // If the state variable isDark is true, the className will be "Dark Mode"
    // (imagine that refers to a CSS class with dark-mode styling).
    // If isDark is false, the className will be "Light Mode".


    <div className={isDark ? "Dark Mode" : "Light Mode"}>

    // onClick is a built-in React event that can be added to any JSX element.
    // Here we put it on a button. It looks a bit like a prop,
    // but instead of passing data we pass a callback function—an event handler.
    // This function runs when the click event occurs and here it calls setIsDark,
    // the state setter function, to update the value of isDark.

    // When updating existing state (like we are here), we want to base the new value
    // on the current state by setting it to the opposite of what it is now.
    // It's important to use a callback function with the state setter:
    // the callback receives the current state as its parameter
    // and returns the new state value. I'll leave a link to why we do this bellow, but I recomend finishing the lab before watching it as it can sometimes make things more confusing.

      <button onClick={() => setIsDark(prev => !prev)}>
        Toggle Mode
      </button>
    </div>
  );
}

export default App;

```

More on react events here
[React Events](https://www.geeksforgeeks.org/reactjs/react-js-events/)
[Did You Know About The UPDATER FUNCTION in React useState?](https://www.youtube.com/watch?v=skO0tmThWDc&ab_channel=DeeecodeTheWeb)

### Deliverables

### Setup

1. Navigate into your project folder: cd usestate
2. Install dependencies: npm install
3. Start the dev server: npm run dev
4. Open http://localhost:5173/

### Tasks

1.  **Add local UI state in Restaurant.jsx**

    - Import `useState` from React.
    - Create two boolean state values:
      - `hours` for toggling the hours section
      - `menu` for toggling the menu section
    - Initialize both to false.
      <details> 
          <summary>Click Here to view solution</summary>

      ```
      import { useState } from "react";

      function Restaurant({ restaurant }) {
      const [hoursOpen, setHoursOpen] = useState(false);
      const [menuOpen, setMenuOpen] = useState(false);

      return (
        <article className="restaurant">
          <img src={restaurant.image} alt={restaurant.name} />
          <h2>{restaurant.name}</h2>
          <ul>
            <li>{restaurant.address}</li>
            <li>{restaurant.phone}</li>
            <li>{restaurant.cuisine}</li>
            <li>Rating: {restaurant.rating}</li>
          </ul>

          <button onClick={() => setHoursOpen(prev => !prev)}>
            {hoursOpen ? "Hide Hours" : "Show Hours"}
          </button>
          <button onClick={() => setMenuOpen(prev => !prev)}>
            {menuOpen ? "Hide Menu" : "Show Menu"}
          </button>

          {menuOpen && (
            <ul>
              {restaurant.menu.map((m, idx) => (
                <li key={idx}>
                  {m.item} ${m.price}
                </li>
              ))}
            </ul>
          )}

          {hoursOpen && (
            <ul >
              {Object.entries(restaurant.hours).map(([day, time]) => (
                <li key={day}>
                  <strong>{day.charAt(0).toUpperCase() + day.slice(1)}:</strong> {time}
                </li>
              ))}
            </ul>
          )}
        </article>
      );
      }

      export default Restaurant;
      ```

      </details>

2.  **Create event handlers**

    - `handleHours` toggles the hours state
    - `handleMenu` toggles the menu state
    - Add onClick={handleHours} and onClick={handleMenu} to two buttons.

      <details> 
           <summary>Click Here to view solution</summary>
         ```
           function Restaurant({ restaurant }) {
             const [hoursOpen, setHoursOpen] = useState(false);
             const [menuOpen, setMenuOpen] = useState(false);

             const handleHours = () => setHoursOpen(p => !p);
             const handleMenu = () => setMenuOpen(p => !p);

             return (
               <>
                 {/* Restaurant deatils */}
                 <button onClick={handleHours}>{hoursOpen ? "Hide Hours" : "Show Hours"}</button>
                 <button onClick={handleMenu}>{menuOpen ? "Hide Menu" : "Show Menu"}</button>
                 {/* conditional sections as above */}
               </>
             );
           }

      ```

      ```

    </details>

3.  **Conditional rendering**

    - If `menu` is true, render a list of menu items from props.restaurant.menu.
    - If `hours` is true, render a list of hours from props.restaurant.hours.
      You can loop through object entries to display each day and time.

      <details> 
          <summary>Click Here to view solution</summary>
        ```

          {menuOpen && <ul>{/_ map menu items _/}</ul>}
          {hoursOpen && <ul>{/_ map hours entries _/}</ul>}

      ```

      </details>
      ```

### What to Submit

1. Push your code to GitHub.
2. Submit the link to your GitHub repository URL.

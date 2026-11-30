# LostLink — Debugging Practice Notes

This guide maps the Week 13 debugging requirement to real parts of this application. It is a learning guide, not a claim that every possible runtime issue has already been tested.

## 1. Debugging state with React DevTools

**Where:** `src/pages/Browse.jsx`, `src/pages/Report.jsx`, and `src/App.jsx`.

- Open the app in the browser and install/use React Developer Tools.
- Select the Browse component and inspect `q`, `type`, `category`, and `location` state.
- Change a filter and confirm the relevant state changes and the report list updates.
- In Report, type in a controlled input and confirm its value is reflected in the component state.

**Common mistake:** Updating a variable directly instead of using its state setter.

Incorrect:
```js
form.title = 'Wallet'
```

Correct pattern used by this project:
```js
setForm(current => ({ ...current, title: 'Wallet' }))
```

React state should be updated through its setter. Use a new object when updating one field of an object state.

## 2. Debugging props and reusable components

**Where:** `src/components/ItemCard.jsx` and `src/pages/Browse.jsx`.

- Inspect the ItemCard component in React Developer Tools.
- Confirm that each card receives an `item` prop from the parent list.
- If a title or location is missing, inspect the incoming `item` object before changing the child component.
- Check the browser console for errors such as reading a property from `undefined`.

**Common mistake:** Passing the wrong prop name.

Incorrect:
```jsx
<ItemCard report={item} />
```

Correct:
```jsx
<ItemCard item={item} />
```

The child expects the prop named `item`.

## 3. Debugging form validation

**Where:** `src/pages/Report.jsx` and `src/pages/ItemDetails.jsx`.

- Submit the report form with required fields empty.
- Check that the validation messages appear.
- Enter valid values and submit again.
- If validation does not behave as expected, place a breakpoint inside the `submit` handler and inspect the `form` and `next` objects.
- Use the browser Console and Sources panels to inspect runtime errors and step through the handler.

## 4. Debugging effects and localStorage

**Where:** `src/App.jsx` and `src/lib/utils.js`.

- Create a demo report and check that it appears in My Reports.
- Refresh the page and check whether the report is restored.
- In browser DevTools → Application → Local Storage, inspect the LostLink keys.
- If data does not persist, inspect the values passed to `saveItems` and the browser console for storage or JSON errors.

The app uses `useEffect` to synchronize report and claim state with localStorage. The state itself remains the source used to render the UI.

## 5. A repeatable debugging process

1. Reproduce the issue with the smallest set of steps.
2. Read the browser console error and identify the component/file.
3. Inspect props and state using React Developer Tools.
4. Add a temporary `console.log` or set a breakpoint at the relevant handler.
5. Fix the underlying state, prop, or rendering issue.
6. Repeat the same steps to verify the fix.
7. Remove temporary logs before submitting.

## Useful browser tools

- **Console:** runtime errors and temporary logs.
- **Sources:** breakpoints and step-by-step JavaScript debugging.
- **Application → Local Storage:** inspect locally saved reports and claims.
- **React Developer Tools:** inspect component hierarchy, props, and state.

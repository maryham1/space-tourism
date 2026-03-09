import { createContext, useReducer, useContext } from "react";

const ComponentContext = createContext();

const intialState = { status: "moon", index: 0, divStatus: "div1" };

function reducer(state, action) {
  switch (action.type) {
    case "moon":
      return { ...state, status: "moon" };

    case "mar":
      return { ...state, status: "mar" };
    case "europa":
      return { ...state, status: "europa" };
    case "titan":
      return { ...state, status: "titan" };
    case "div1":
      return { ...state, divStatus: "div1" };
    case "div2":
      return { ...state, divStatus: "div2" };
    case "div3":
      return { ...state, divStatus: "div3" };
    case "goTo":
      return { ...state, index: action.payload };
    case "next":
      return { ...state, index: (state.index + 1) % 4 };
    case "prev":
      return { ...state, index: (state.index - 1 + 4) % 4 };
  }
}

export function ComponetContextProvider({ children }) {
  const [{ status, index, divStatus }, dispatch] = useReducer(
    reducer,
    intialState,
  );

  return (
    <ComponentContext.Provider value={{ status, dispatch, index, divStatus }}>
      {children}
    </ComponentContext.Provider>
  );
}

export function useComponent() {
  const context = useContext(ComponentContext);
  if (context === undefined) throw new Error("outside the component");
  return context;
}

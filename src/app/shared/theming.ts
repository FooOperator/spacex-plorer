interface CSSTheme {
  textColor: string;
  backgroundColor: string;
}

export const themes : { [key: string]: CSSTheme } = {
  dark: {
    textColor: "text-white",
    backgroundColor: "bg-black"
  },
  light: {
    textColor: "text-black",
    backgroundColor: "bg-white"
  }
};

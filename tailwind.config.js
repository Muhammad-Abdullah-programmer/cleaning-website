/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { pine: "#0f3d33", moss: "#1b5e4b", lime: "#b7f35c", mist: "#f1f7f3", ink: "#10211c" },
    fontFamily: { display: ["\"Bricolage Grotesque\"", "system-ui", "sans-serif"], body: ["\"Instrument Sans\"", "system-ui", "sans-serif"] },
  } },
};

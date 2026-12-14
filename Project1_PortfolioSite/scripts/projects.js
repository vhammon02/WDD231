const projects = {
  project1: {
    title: "KalorieTrak - A Calorie Tracking App",
    description: "A simple app to track daily calorie intake and expenditure.",
    image: new URL("../images/KalorieTrak.png", import.meta.url).href,
    tag: "ui",
  },
  project2: {
    title: "StyleStage Team Project",
    description:
      "A collaborative project inspired by the stylestage community website.",
    image: new URL("../images/StyleStage.png", import.meta.url).href,
    tag: "wdd",
  },
  project3: {
    title: "Chimera Crusade",
    description: "Fantasy themed comic project.",
    image: new URL("../images/ChimeraCrusadeLogoWide.png", import.meta.url).href,
    tag: "gd",
  },
  project4: {
    title:
      "Big long project title that is meant to test the layout and responsiveness of the project cards in the portfolio site",
    description:
      "A really long description that is meant to test how the project cards handle overflow and text wrapping in the portfolio site layout. This should help ensure that the design remains consistent and visually appealing even with larger amounts of content.",
    image: new URL("../images/ChimeraCrusadeLogoWide.png", import.meta.url).href,
    tag: "wdd",
  },
};

export default projects;

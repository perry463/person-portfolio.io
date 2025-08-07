function changeAboutColor() {
  let aboutMe = document.getElementById("aboutMe");
  let homePage = document.getElementById("homePage");
  let myProjects = document.getElementById("myProjects");
  let contactMe = document.getElementById("contactMe");

  let about = document.getElementById("about");
  let contact = document.getElementById("contact");
  let projects = document.getElementById("projects");

  if (aboutMe) {
    aboutMe.style.background =
      "linear-gradient(135deg, hsl(310, 90%, 65%), hsl(220, 100%, 70%))";
    aboutMe.style.boxShadow =
      "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
    aboutMe.style.color = "white";
    homePage.style.background = "none";
    homePage.style.color = "rgb(148, 145, 141)";
    homePage.style.boxShadow = "none";
    myProjects.style.background = "none";
    myProjects.style.color = "rgb(148, 145, 141)";
    myProjects.style.boxShadow = "none";
    contactMe.style.background = "none";
    contactMe.style.boxShadow = "none";
    contactMe.style.color = "rgb(148, 145, 141)";

    if (about) {
      about.scrollIntoView({ behavior: "smooth" });
      about.style.boxShadow =
        "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
      contact.style.boxShadow = "none";
      projects.style.boxShadow = "none";
    } else {
      console.log("Target element not found.");
    }
  }
  //   }
}
function changeHomeColor() {
  let homePage = document.getElementById("homePage");
  let aboutMe = document.getElementById("aboutMe");
  let myProjects = document.getElementById("myProjects");
  let contactMe = document.getElementById("contactMe");
  let projects = document.getElementById("projects");
  let contact = document.getElementById("contact");
  let about = document.getElementById("about");
  let body1 = document.getElementById("body1");

  if (homePage) {
    homePage.style.background =
      "linear-gradient(135deg, hsl(310, 90%, 65%), hsl(220, 100%, 70%))";
    homePage.style.boxShadow =
      "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
    homePage.style.color = "white";
    aboutMe.style.background = "none";
    aboutMe.style.boxShadow = "none";
    aboutMe.style.color = "rgb(148, 145, 141)";
    myProjects.style.background = "none";
    myProjects.style.boxShadow = "none";
    myProjects.style.color = "rgb(148, 145, 141)";
    contactMe.style.background = "none";
    contactMe.style.boxShadow = "none";
    contactMe.style.color = "rgb(148, 145, 141)";
    if (body1) {
      body1.scrollIntoView({ behavior: "smooth" });
      body1.style.boxShadow =
        "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
      contact.style.boxShadow = "none";
      about.style.boxShadow = "none";
      projects.style.boxShadow = "none";
    } else {
      console.log("Target element not found.");
    }
  }
}

function changeProjectsColor() {
  let myProjects = document.getElementById("myProjects");
  let homePage = document.getElementById("homePage");
  let aboutMe = document.getElementById("aboutMe");
  let contactMe = document.getElementById("contactMe");
  let projects = document.getElementById("projects");
  let contact = document.getElementById("contact");
  let about = document.getElementById("about");
  let body1 = document.getElementById("body1");

  if (myProjects) {
    myProjects.style.background =
      "linear-gradient(135deg, hsl(310, 90%, 65%), hsl(220, 100%, 70%))";
    myProjects.style.boxShadow =
      "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
    myProjects.style.color = "white";
    aboutMe.style.background = "none";
    aboutMe.style.boxShadow = "none";
    aboutMe.style.color = "rgb(148, 145, 141)";
    homePage.style.background = "none";
    homePage.style.boxShadow = "none";
    homePage.style.color = "rgb(148, 145, 141)";
    contactMe.style.background = "none";
    contactMe.style.boxShadow = "none";
    contactMe.style.color = "rgb(148, 145, 141)";
    if (projects) {
      projects.scrollIntoView({ behavior: "smooth" });
      projects.style.boxShadow =
        "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
      contact.style.boxShadow = "none";
      about.style.boxShadow = "none";
      body1.style.boxShadow = "none";
    } else {
      console.log("Target element not found.");
    }
  }
}
function changContactColor() {
  let contactMe = document.getElementById("contactMe");
  let homePage = document.getElementById("homePage");
  let myProjects = document.getElementById("myProjects");
  let aboutMe = document.getElementById("aboutMe");
  // The HTML Element tag to link
  let contact = document.getElementById("contact");
  let about = document.getElementById("about");
  let projects = document.getElementById("projects");
  let body1 = document.getElementById("body1");

  if (contactMe) {
    contactMe.style.background =
      "linear-gradient(135deg, hsl(310, 90%, 65%), hsl(220, 100%, 70%))";
    contactMe.style.boxShadow =
      "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
    contactMe.style.color = "white";
    aboutMe.style.background = "none";
    aboutMe.style.boxShadow = "none";
    aboutMe.style.color = "rgb(148, 145, 141)";
    homePage.style.background = "none";
    homePage.style.boxShadow = "none";
    homePage.style.color = "rgb(148, 145, 141)";
    myProjects.style.background = "none";
    myProjects.style.boxShadow = "none";
    myProjects.style.color = "rgb(148, 145, 141)";
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
      contact.style.boxShadow =
        "0 0 25px hsla(310, 90%, 70%, 0.8),  0 0 40px hsla(220, 100%, 70%, 0.6)";
      about.style.boxShadow = "none";
      projects.style.boxShadow = "none";
      body1.style.boxShadow = "none";
    } else {
      console.log("Target element not found.");
    }
  }
}

const P_text = document.getElementById("project-text");
// const themeWhite = document.getElementById("themeWhite");
// themeWhite.addEventListener("click", function (event) {
// document.body.style.backgroundColor = "white";
// homePage.style.color = "rgb(148, 145, 141)";
// aboutMe.style.color = "rgb(148, 145, 141)";
// contactMe.style.color = "rgb(148, 145, 141)";
// myProjects.style.color = "rgb(148, 145, 141)";
// P_text.style.color = "hsla(240, 6%, 11%, 1.00)";
// P_text.style.fontWeight = "600";
// });

document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");

    // Optional: change icon based on theme
    if (document.body.classList.contains("light-theme")) {
      themeToggle.classList.remove("bx-sun");
      themeToggle.classList.add("bx-moon");
      homePage.style.color = "rgb(148, 145, 141)";
      aboutMe.style.color = "rgb(148, 145, 141)";
      contactMe.style.color = "rgb(148, 145, 141)";
      myProjects.style.color = "rgb(148, 145, 141)";
      P_text.style.color = "hsla(240, 6%, 11%, 1.00)";
      P_text.style.fontWeight = "600";
    } else {
      themeToggle.classList.remove("bx-moon");
      themeToggle.classList.add("bx-sun");
      homePage.style.color = "white";
      aboutMe.style.color = "white";
      contactMe.style.color = "white";
      myProjects.style.color = "white";
      P_text.style.color = "white";
      P_text.style.fontWeight = "";
    }
  });
});

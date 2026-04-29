
export function loadMenu(){
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Menu";

    const subheading = document.createElement("h2");
    subheading.textContent = "What would you like to have today?";

    content.appendChild(heading);
    content.appendChild(subheading);
}
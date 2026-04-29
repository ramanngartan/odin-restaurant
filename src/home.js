
export function loadHome(){
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Hookah Bar!";

    const image = document.createElement("img");
    image.src = "https://images.unsplash.com/photo-1600891964599-f61ba0e24092";
    image.alt = "restaurant dish";
    image.width = 400;

    const subheading = document.createElement("h2");
    subheading.textContent = "Welcome to the best Hookah lounge in the city!";

    content.appendChild(heading);
    content.appendChild(image);
    content.appendChild(subheading);
}
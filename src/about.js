
export function loadAbout(){
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "About";

    const subheading = document.createElement("h2");
    subheading.textContent = "Who we are..";

    const para1 = document.createElement("p");
    para1.textContent = "some random lorem ipsum bullshit about this fake ass restaurant page."

    content.appendChild(heading);
    content.appendChild(subheading);
    content.appendChild(para1); 
}
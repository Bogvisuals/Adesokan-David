const aboutText = document.getElementById("aboutText");
const toggleBtn = document.getElementById("toggleBtn");

let isOriginal = true;

toggleBtn.addEventListener("click", function () {
    if (isOriginal) {
        aboutText.textContent =
            "I love coding, exploring new technologies, and challenging myself daily. My dream is to grow into a skilled software developer and build impactful digital solutions 🚀";
        toggleBtn.textContent = "Back to Normal Bio";
    } else {
        aboutText.textContent =
            "I am a Computer Science student passionate about technology and web development. My goal is to become a professional software developer and create solutions that solve real-world problems. I enjoy learning new skills and improving daily.";
        toggleBtn.textContent = "Switch Bio";
    }

    isOriginal = !isOriginal;
});

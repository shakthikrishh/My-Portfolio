
// Portfolio project folders

const projects = {
  "Video Editing": {
    description: "My video editing works and creative videos.",
    files: []
  },

  "Short Films": {
    description: "My short films and cinematic projects.",
    files: []
  },

  "Photo Editing": {
    description: "My photo editing and creative designs.",
    files: []
  },

  "Web Development": {
    description: "My website designs and development projects.",
    files: []
  }
};

// Open project folder

function openFolder(name) {
  const folder = projects[name];

  if (!folder) return;

  const content = document.getElementById("folderContent");
  const title = document.getElementById("folderTitle");
  const description = document.getElementById("folderDescription");

  title.textContent = name;
  description.textContent = folder.description;

  content.style.display = "block";

  content.scrollIntoView({
    behavior: "smooth"
  });
}

// Close project folder

function closeFolder() {
  document.getElementById("folderContent").style.display = "none";
}

// Welcome message

console.log("Welcome to Ilambarathi Portfolio!");

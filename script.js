const issueForm = document.getElementById("issue-form");
const fileInput = document.getElementById("attachment");
const filePreview = document.getElementById("file-preview");
const tableBody = document.querySelector("#issues-table tbody");

let issueId = 1;

fileInput.addEventListener("change", () => {
  filePreview.innerHTML = "";
  Array.from(fileInput.files).forEach((file) => {
    const chip = document.createElement("span");
    chip.className = "file-chip";
    chip.textContent = `${file.name} (${Math.ceil(file.size / 1024)} KB)`;
    filePreview.appendChild(chip);
  });
});

issueForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(issueForm);
  const files = Array.from(fileInput.files);

  if (!files.length) {
    return;
  }

  const emptyState = tableBody.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }

  const row = document.createElement("tr");

  const attachmentContainer = document.createElement("div");
  attachmentContainer.className = "attachments";

  files.forEach((file) => {
    const fileUrl = URL.createObjectURL(file);

    if (file.type.startsWith("image/")) {
      const image = document.createElement("img");
      image.src = fileUrl;
      image.alt = file.name;
      image.loading = "lazy";
      attachmentContainer.appendChild(image);
      return;
    }

    if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = fileUrl;
      video.controls = true;
      attachmentContainer.appendChild(video);
      return;
    }

    const link = document.createElement("a");
    link.href = fileUrl;
    link.textContent = file.name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    attachmentContainer.appendChild(link);
  });

  row.innerHTML = `
    <td>${issueId++}</td>
    <td>${formData.get("title")}</td>
    <td>${formData.get("platform")}</td>
    <td>${formData.get("severity")}</td>
    <td>${formData.get("status")}</td>
    <td>${formData.get("description")}</td>
    <td></td>
  `;

  row.querySelector("td:last-child").appendChild(attachmentContainer);
  tableBody.appendChild(row);

  issueForm.reset();
  filePreview.innerHTML = "";
});

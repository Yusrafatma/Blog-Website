document.getElementById('commentForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name && message) {
    const commentList = document.getElementById('commentList');
    const comment = document.createElement('div');
    comment.classList.add('comment');
    comment.innerHTML = `<strong>${name}</strong><p>${message}</p>`;
    commentList.appendChild(comment);

    // Clear input fields
    document.getElementById('name').value = '';
    document.getElementById('message').value = '';
  }
});



  document.getElementById("searchInput").addEventListener("keyup", function () {
    let input = this.value.toLowerCase();
    let sections = document.querySelectorAll("section.extinct");

    sections.forEach(function (section) {
      let text = section.innerText.toLowerCase();
      if (text.includes(input)) {
        section.style.display = "flex"; // or "block" depending on your layout
      } else {
        section.style.display = "none";
      }
    });
  });


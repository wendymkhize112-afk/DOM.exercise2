    let profileCard = document.getElementById("profileCard");
    let profileName = document.getElementById("profileName");
    let profileRole = document.getElementById("profileRole");
    let profileImage = document.getElementById("profileImage");

   
        document.getElementById("updateNameBtn").addEventListener("click", () => {
      let newName = prompt("Enter a new name:");
      if (newName && newName.trim()) {
        profileName.textContent = newName.trim();
      }
    });

    document.getElementById("updateRoleBtn").addEventListener("click", () => {
      let newRole = prompt("Enter a new role:");
      if (newRole && newRole.trim()) {
        profileRole.textContent = newRole.trim();
      }
    });

    document.getElementById("toggleStatusBtn").addEventListener("click", () => {
      profileCard.classList.toggle("active-status");
    });

    document.getElementById("changeImageBtn").addEventListener("click", () => {
      let imageUrl = prompt("Enter a URL for the new profile image:");
      if (imageUrl && imageUrl.trim()) {
        profileImage.src = imageUrl.trim();
      }
    });
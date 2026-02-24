function showSection(sectionId) {
    document.querySelectorAll('.content').forEach(sec => {
      sec.classList.remove('active');
    });
  
    document.getElementById(sectionId).classList.add('active');
  
    document.getElementById('pageTitle').innerText =
      sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
  }
  
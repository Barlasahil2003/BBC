function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

function showButton(card, link) {
    const btn = card.querySelector(".view-btn");

    btn.style.display = "inline-block";

    btn.onclick = function(e) {
        e.stopPropagation();
        window.location.href = link;
    };
}

// SCROLL ANIMATION FOR LEADERS
const leaders = document.querySelectorAll(".leader-card");

window.addEventListener("scroll", () => {
    leaders.forEach((card, index) => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 150); // delay for stagger effect
        }
    });
});

function toggleMemberList() {
    const list = document.getElementById("memberList");

    if (list.style.display === "block") {
        list.style.display = "none";
    } else {
        list.style.display = "block";
    }
}

function toggleMemberList() {
    document.getElementById("memberList").classList.toggle("show");
}

function openPopup() {
    document.getElementById("memberPopup").style.display = "flex";
}

function closePopup() {
    document.getElementById("memberPopup").style.display = "none";
}

/* CLOSE WHEN CLICK OUTSIDE */
window.onclick = function(event) {
    const popup = document.getElementById("memberPopup");
    if (event.target === popup) {
        popup.style.display = "none";
    }
}

// SMART SEARCH (NAME + ROLE)
// CASE-INSENSITIVE SEARCH (FINAL)
// SEARCH WITH RESET
function searchMembers() {
    let input = document.getElementById("searchInput").value.trim().toLowerCase();
    let members = document.querySelectorAll(".member-item");

    // 🔥 IF EMPTY → SHOW ALL MEMBERS
    if (input === "") {
        members.forEach(member => {
            member.style.display = "block";
        });
        return;
    }

    members.forEach(member => {
        let name = member.querySelector("h3").innerText.toLowerCase();
        let role = member.dataset.role.toLowerCase();

        if (name.includes(input) || role.includes(input)) {
            member.style.display = "block";
        } else {
            member.style.display = "none";
        }
    });
}

// DATA (names + roles)
function showSuggestions() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let box = document.getElementById("suggestionBox");

    box.innerHTML = "";

    if (input === "") {
        box.style.display = "none";
        return;
    }

    let members = document.querySelectorAll(".member-item");

    members.forEach(member => {
        let name = member.querySelector("h3").innerText;
        let role = member.dataset.role;

        if (name.toLowerCase().includes(input) || role.includes(input)) {
            let div = document.createElement("div");
            div.innerText = name + " (" + role + ")";

            div.onclick = () => selectSuggestion(name);

            box.appendChild(div);
        }
    });

    box.style.display = "block";
}
// SHOW SUGGESTIONS
function showSuggestions() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let box = document.getElementById("suggestionBox");

    box.innerHTML = "";

    if (input === "") {
        box.style.display = "none";
        return;
    }

    memberData.forEach(member => {
        if (member.name.toLowerCase().includes(input) || member.role.includes(input)) {
            let div = document.createElement("div");
            div.innerText = member.name + " (" + member.role + ")";

            div.onclick = () => selectSuggestion(member.name);

            box.appendChild(div);
        }
    });

    box.style.display = "block";
}

// WHEN CLICK SUGGESTION
function selectSuggestion(name) {
    document.getElementById("searchInput").value = name;
    document.getElementById("suggestionBox").style.display = "none";

    let members = document.querySelectorAll(".member-item");

    members.forEach(member => {
        let memberName = member.querySelector("h3").innerText.toLowerCase();

        if (memberName === name.toLowerCase()) {
            member.style.display = "block";
        } else {
            member.style.display = "none";
        }
    });
}

// FILTER FUNCTION (FIXED)
function filterMembers(role) {
    let members = document.querySelectorAll(".member-item");

    members.forEach(member => {
        if (role === "all" || member.dataset.role === role) {
            member.style.display = "block";
        } else {
            member.style.display = "none";
        }
    });
}

function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("suggestionBox").style.display = "none";

    let members = document.querySelectorAll(".member-item");

    members.forEach(member => {
        member.style.display = "block";
    });
}

// OPEN LIGHTBOX
function openLightbox(src) {
    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightbox-img").src = src;

    // SET DOWNLOAD LINK
    document.getElementById("downloadBtn").href = src;
}

// CLOSE LIGHTBOX
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

document.getElementById("lightbox").onclick = function(e) {
    if (e.target.id === "lightbox") {
        closeLightbox();
    }
}
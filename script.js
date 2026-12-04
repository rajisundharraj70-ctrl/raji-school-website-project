// ================= SP SCHOOL - script.js =================

// 1. CONTACT FORM VALIDATION - contact.html ku
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("msg").value.trim();

    if (name == "" || email == "" || msg == "") {
        alert("Please fill all fields!");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please Enter Valid Email!");
        return false;
    }

    if (name.length < 3) {
        alert("Name must be at least 3 letters!");
        return false;
    }

    if (msg.length < 10) {
        alert("Message must be at least 10 letters!");
        return false;
    }

    alert("Thank You " + name + "! Message Sent Successfully! We will contact you soon.");
    return true;
}

// 2. ADMISSION FORM VALIDATION - nee admission form vecha use aagum
function validateAdmission() {
    let sname = document.getElementById("studentName").value.trim();
    let parent = document.getElementById("parentName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let stdClass = document.getElementById("classSelect").value;

    if (sname == "" || parent == "" || phone == "") {
        alert("Please fill all fields!");
        return false;
    }

    if (phone.length != 10 || isNaN(phone)) {
        alert("Please Enter Valid 10 Digit Phone Number!");
        return false;
    }

    if (stdClass == "") {
        alert("Please Select Class!");
        return false;
    }

    alert("Admission Request Sent for " + sname + " - Class " + stdClass);
    return true;
}

// 3. WELCOME MESSAGE - Home page load aana odane
window.onload = function() {
    console.log("Welcome to SP SCHOOL Website");
};

// 4. GALLERY IMAGE CLICK - gallery.html la photo click panna perusa theriyum
function openImage(imgSrc) {
    alert("You clicked: " + imgSrc);
}

// 5. BACK TO TOP BUTTON
function goTop() {
    window.scrollTo(0, 0);
}
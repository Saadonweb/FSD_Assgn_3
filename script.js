document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formSection");
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const formMessage = document.getElementById("formMessage");

    const errorMap = {
        username: document.getElementById("usernameError"),
        email: document.getElementById("emailError"),
        phone: document.getElementById("phoneError"),
        password: document.getElementById("passwordError"),
        confirmPassword: document.getElementById("confirmPasswordError")
    };

    function setError(field, message) {
        errorMap[field].textContent = message;
    }

    function clearErrors() {
        Object.keys(errorMap).forEach((key) => {
            errorMap[key].textContent = "";
        });
    }

    // Validation regex patterns.
    const emailPattern = /^[A-Za-z]{2,}@[A-Za-z]{3}\.[A-Za-z]{2,3}$/;
    const phonePattern = /^\d{10}$/;
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[&$#@])[A-Za-z\d&$#@]{7,}$/;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearErrors();
        formMessage.textContent = "";

        const usernameValue = username.value.trim();
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const passwordValue = password.value.trim();
        const confirmPasswordValue = confirmPassword.value.trim();

        let isValid = true;

        if (!usernameValue) {
            setError("username", "Username cannot be empty.");
            isValid = false;
        }

        if (!emailValue) {
            setError("email", "Email cannot be empty.");
            isValid = false;
        } else if (!emailPattern.test(emailValue)) {
            setError("email", "Email must be like ab@xyz.com (3 letters between @ and .).");
            isValid = false;
        }

        if (!phoneValue) {
            setError("phone", "Phone number cannot be empty.");
            isValid = false;
        } else if (!phonePattern.test(phoneValue)) {
            setError("phone", "Phone number must be numeric and exactly 10 digits.");
            isValid = false;
        }

        if (!passwordValue) {
            setError("password", "Password cannot be empty.");
            isValid = false;
        } else if (!passwordPattern.test(passwordValue)) {
            setError("password", "Min 7 chars with one capital, one digit, and one special (&,$,#,@).");
            isValid = false;
        }

        if (!confirmPasswordValue) {
            setError("confirmPassword", "Confirm password cannot be empty.");
            isValid = false;
        } else if (passwordValue !== confirmPasswordValue) {
            setError("confirmPassword", "Password and confirm password must match.");
            isValid = false;
        }

        if (isValid) {
            formMessage.style.color = "#0b6f5d";
            formMessage.textContent = "Form submitted successfully.";
        } else {
            formMessage.style.color = "#b42318";
            formMessage.textContent = "Please fix the errors and submit again.";
        }
    });

    // DOM: getElementById + innerHTML.
    const domText = document.getElementById("domText");
    const changeTextBtn = document.getElementById("changeTextBtn");
    if (domText && changeTextBtn) {
        changeTextBtn.addEventListener("click", () => {
            domText.innerHTML = "Text changed using <strong>innerHTML</strong> and <code>getElementById</code>.";
        });
    }

    // DOM: getElementsByClassName + style changes.
    const domItems = document.getElementsByClassName("dom-item");
    const changeStyleBtn = document.getElementById("changeStyleBtn");
    if (changeStyleBtn && domItems.length > 0) {
        changeStyleBtn.addEventListener("click", () => {
            for (let i = 0; i < domItems.length; i += 1) {
                domItems[i].style.color = "#0f3460";
                domItems[i].style.position = "relative";
                domItems[i].style.left = "10px";
                domItems[i].style.borderColor = "#0f3460";
            }
        });
    }

    // DOM: getElementsByTagName demonstration.
    const allParagraphs = document.getElementsByTagName("p");
    if (allParagraphs.length > 0) {
        allParagraphs[0].style.fontWeight = "700";
    }

    // DOM: Change image source.
    const profileImage = document.getElementById("profileImage");
    const changeImageBtn = document.getElementById("changeImageBtn");
    let imageToggle = false;
    if (profileImage && changeImageBtn) {
        changeImageBtn.addEventListener("click", () => {
            imageToggle = !imageToggle;
            profileImage.src = imageToggle
                ? "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80"
                : "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80";
        });
    }

    // DOM: Add text node and attach to parent.
    const domList = document.getElementById("domList");
    const addNodeBtn = document.getElementById("addNodeBtn");
    if (domList && addNodeBtn) {
        addNodeBtn.addEventListener("click", () => {
            const li = document.createElement("li");
            li.className = "dom-item";
            const textNode = document.createTextNode("New activity added via text node");
            li.appendChild(textNode);
            domList.appendChild(li);
        });
    }

    // DOM: Delete node.
    const deleteNodeBtn = document.getElementById("deleteNodeBtn");
    if (domList && deleteNodeBtn) {
        deleteNodeBtn.addEventListener("click", () => {
            if (domList.lastElementChild) {
                domList.removeChild(domList.lastElementChild);
            }
        });
    }

    // jQuery operations.
    if ($("#jqChangeBtnText").length) {
        $("#jqChangeBtnText").on("click", function () {
            $(this).text("Text changed by jQuery");
        });
    }

    if ($("#jqSetBg").length) {
        $("#jqSetBg").on("click", () => {
            $("#jquerySection").css("background-image", "linear-gradient(130deg, rgba(255,255,255,0.94), rgba(199, 234, 244, 0.72))");
        });
    }

    if ($("#jqReadForm").length) {
        $("#jqReadForm").on("click", () => {
            const info = `Username: ${$("#username").val().trim() || "-"}, Email: ${$("#email").val().trim() || "-"}`;
            $("#jqOutput").text(info);
        });
    }

    if ($("#jqAddAttr").length) {
        $("#jqAddAttr").on("click", () => {
            $("#infoLink").attr("title", "Reference opened using jQuery attribute method");
            $("#jqOutput").text("Title attribute added to jQuery reference link.");
        });
    }

    // Reveal animation observer.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

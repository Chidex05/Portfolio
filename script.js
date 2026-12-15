const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("nav-open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll(".links a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("nav-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}

const parts= [["Hey, I'm Udeh, Peculiar " , ""], 
["Chidirim", "name"],
[".\nI build things for the web. ", ""]];
const hero= document.getElementById("hero");
let p= 0, i= 0, span;

function type() {
	if (p === parts.length) return;
	const[text,cls]= parts[p];
	if (i=== 0){
		span= document.createElement("span");
		span.className= cls;
		hero.append(span)
	}
	span.textContent += text[i++];
	if (i === text.length){p++; i = 0;}
	setTimeout(type,100);
}
if(hero) type()






// Basic contact form validation (progressively enhanced)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
	const nameInput = document.getElementById('input_name');
	const emailInput = document.getElementById('input-email');
	const messageInput = document.getElementById('input-message');
	const outputName = document.getElementById('output1');
	const outputEmail = document.getElementById('output2');
	const outputMessage = document.getElementById('output3');

	const clearErrors = () => {
		if (outputName) outputName.textContent = '';
		if (outputEmail) outputEmail.textContent = '';
		if (outputMessage) outputMessage.textContent = '';
	};

	[nameInput, emailInput, messageInput].forEach(el => {
		if (el) el.addEventListener('input', clearErrors);
	});

	contactForm.addEventListener('submit', function (e) {
		let valid = true;
		clearErrors();

		if (!nameInput || !nameInput.value.trim()) {
			if (outputName) outputName.textContent = 'Enter your name';
			valid = false;
		}

		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
			if (outputEmail) outputEmail.textContent = 'Enter a valid email';
			valid = false;
		}

		if (!messageInput || !messageInput.value.trim()) {
			if (outputMessage) outputMessage.textContent = 'Enter your message';
			valid = false;
		}

		if (!valid) e.preventDefault();
	});
}
     

// Mobile "See more" toggle for the About section
document.addEventListener('DOMContentLoaded', function () {
    const seeBtn = document.querySelector('.see-more-btn');
    const aboutText = document.querySelector('.about-me .about-me-text');

    if (seeBtn && aboutText) {
        seeBtn.addEventListener('click', function () {
            const expanded = aboutText.classList.toggle('expanded');
            seeBtn.setAttribute('aria-expanded', expanded);
            seeBtn.textContent = expanded ? 'See less' : 'See more';
        });
    }
});



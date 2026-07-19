// FAQ Accordion

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;
        const icon = question.querySelector("span");

        // Close all other FAQs
        faqQuestions.forEach((item) => {

            if(item !== question){

                item.nextElementSibling.style.maxHeight = null;
                item.querySelector("span").textContent = "+";

            }

        });

        // Toggle current FAQ
        if(answer.style.maxHeight){

            answer.style.maxHeight = null;
            icon.textContent = "+";

        }else{

            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "×";

        }

    });

});


// Navbar background on scroll

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "rgba(0,0,0,0.95)";
        navbar.style.backdropFilter = "blur(8px)";
        navbar.style.transition = "0.3s";

    }else{

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";

    }

});
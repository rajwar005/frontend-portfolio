// =======================
// 1. Smooth Scroll
// =======================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target){
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// =======================
// 2. Scroll Animation
// =======================
const cards = document.querySelectorAll('.card');

function showOnScroll(){
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if(position < screen - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);


// =======================
// 3. Dark / Light Mode Toggle
// =======================
const toggleBtn = document.getElementById("themeToggle");

if(toggleBtn){
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");
    });
}


// =======================
// 4. Typing Effect
// =======================
const typingElement = document.getElementById("typing");

if(typingElement){
    const text = "Frontend Developer";
    let i = 0;

    function type(){
        if(i < text.length){
            typingElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}


// =======================
// 5. Project Filter
// =======================
function filterProjects(type){
    const projects = document.querySelectorAll('.project');

    projects.forEach(p => {
        if(type === 'all' || p.classList.contains(type)){
            p.style.display = "block";
        } else {
            p.style.display = "none";
        }
    });
}

// Button ke liye global banana
window.filterProjects = filterProjects;


// =======================
// 6. Scroll Progress Bar
// =======================
const progressBar = document.getElementById("progressBar");

if(progressBar){
    window.addEventListener("scroll", () => {
        const scrollTop = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / height) * 100;

        progressBar.style.width = progress + "%";
    });
}


// =======================
// 7. Active Section Highlight
// =======================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("a[href^='#']");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if(pageYOffset >= top){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
});


// =======================
// 8. Simple Loader (Optional)
// =======================
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if(loader){
        loader.style.display = "none";
    }
});
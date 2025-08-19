        const navbar = document.getElementById("navbar");
        const links = document.querySelectorAll(".nav-links li a");
        const sections = document.querySelectorAll("section");
        const menuToggle = document.getElementById("menu-toggle");
        const navLinks = document.querySelector(".nav-links");

        
        window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);

        
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 60;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }
        });
        links.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
        });

        
        links.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const targetId = link.getAttribute("href");
            document.querySelector(targetId).scrollIntoView({
                behavior: "smooth"
            });
            
            navLinks.classList.remove("show");
        });
        });

        
        menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        });
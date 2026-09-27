document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const backToTop = document.getElementById("backToTop");
    const reveals = document.querySelectorAll(".reveal");

    const handleScroll = () => {
        if (window.scrollY > 40) {
            header?.classList.add("scrolled");
            backToTop?.classList.add("show");
        } else {
            header?.classList.remove("scrolled");
            backToTop?.classList.remove("show");
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add("visible"));
    }

    backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

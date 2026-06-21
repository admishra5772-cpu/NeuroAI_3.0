const animatedElements = document.querySelectorAll(
    ".feature-card,.pricing-card,.testimonial-card,.stat-card"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("fade-in");

        }

    });

});

animatedElements.forEach(el => {
    observer.observe(el);
});
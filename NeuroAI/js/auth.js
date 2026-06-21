const forms = document.querySelectorAll("form");

forms.forEach(form => {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const button = form.querySelector("button");

        button.innerHTML = "Please wait...";

        button.style.opacity = "0.7";

        setTimeout(() => {

            showToast("Login Successful");

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1200);

        }, 1000);

    });

});

function showToast(message){

    const toast = document.createElement("div");

    toast.classList.add("toast");

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        ${message}
    `;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    },100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(()=>{
            toast.remove();
        },500);

    },3000);

}
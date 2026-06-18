console.log("Dashboard Loaded");

// Welcome Message

window.addEventListener("load", () => {

    console.log(
        "Welcome to Mediai Dashboard"
    );

});

// Sidebar Menu Click

const menuItems =
document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i =>
            i.classList.remove("active")
        );

        item.classList.add("active");

    });

});
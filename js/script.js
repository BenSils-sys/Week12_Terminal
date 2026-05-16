const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    if(!form.checkValidity()){

        event.preventDefault();
        event.stopPropagation();

    }
    else{

        event.preventDefault();

        alert("Form submitted successfully!");

        form.reset();
    }

    form.classList.add("was-validated");

});
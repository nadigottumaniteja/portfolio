function showMessage(){
    alert("Welcome To My Portfolio Website!");
}

document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields");
    }
    else{
        alert("Form Submitted Successfully");
    }

});
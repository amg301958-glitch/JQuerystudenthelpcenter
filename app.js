// TOGGLE BUTTON
//when the user click the button
$("#aboutBtn").click(function () {
    //show or hide the course information
    $("#aboutText").slideToggle();
});
//HOVER EVENT
//when the mouse enters a user card
$(".course-card").hover(function () {
    //Increase the size of the card
    $(this).css("transform", "scale(1.05)");
});

//CHANGE EVENT
//Detect when the user selected a  course 
$("#courseSelect").change(function () {
    //get the selected course
    let Course = $(this).val();
    //display the selected course
    if (Course!= "") {
        $("#selectedCourse").text("You selected: " + Course);
    }
    else {
        //clear the message
        $("#selectedCourse").text("");
    }});
//Accordion, event delegation
//Use .on() for event delegation
$("#faqContainer").on("click", ".question", function () {
    // Find the answer immediately
    //After the clicked question 
    $(this).next(".answer").slideToggle();
});
//OPEN MODAL
//when contact us button is clicked
$("#contactBtn").click(function () {
    //Disply the modal
    $("#contactModal").css("display" ,"flex");
//close MODAL
//When close button is clicked
    $("#closeModal").click(function () {
        //Hide the modal
        $("#contactModal").fadeOut();
    });
        //SUNMIT BUTTON
    //When the submit button is clicked
    $("#submitBtn").click(function () {
    
    
});
//DISPLY a message 
alert("Thank you for contacting us. We will get back to you soon.");
});

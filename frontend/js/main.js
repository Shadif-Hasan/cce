// EasyTicket Main JavaScript File

console.log("EasyTicket system loaded successfully.");


// ----------------------------------
// Search Bus Button Function
// ----------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.querySelector(".search-box button");

    if (searchButton) {
        searchButton.addEventListener("click", function () {

            const fromCity = document.querySelector(".search-box input:nth-child(1)").value;
            const toCity = document.querySelector(".search-box input:nth-child(2)").value;
            const travelDate = document.querySelector(".search-box input:nth-child(3)").value;

            if (!fromCity || !toCity || !travelDate) {
                alert("Please fill all fields before searching.");
                return;
            }

            // Redirect to bus list page
            window.location.href = "pages/bus-list.html";
        });
    }

});


// ----------------------------------
// Seat Selection Highlight
// ----------------------------------

function selectSeat(seatElement) {

    if (seatElement.classList.contains("booked")) {
        return;
    }

    seatElement.classList.toggle("selected");
}


// ----------------------------------
// Simple Booking Confirmation
// ----------------------------------

function confirmBooking() {

    const selectedSeats = document.querySelectorAll(".seat.selected");

    if (selectedSeats.length === 0) {
        alert("Please select at least one seat.");
        return;
    }

    let seatNumbers = [];

    selectedSeats.forEach(seat => {
        seatNumbers.push(seat.innerText);
    });

    alert("Seats booked: " + seatNumbers.join(", "));

}
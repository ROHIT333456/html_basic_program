// Get the display element by its ID
const display = document.getElementById('display');


//function to append input to the display
function appendToDisolay(input) {
    display.value += input
    //Append the input to the current value of the display
}

// Function to clear the display 
function cleardisolay() {
    display.value = "";

    //Set the display value to an empty string    
}

//Function to calculate the result based on the display value
function calculate() {

    try {
        display.value = eval(display.value)
        // Evaluate the expression in the display
    }
    catch (error) {
        display.value = "Error";
        //It an error occurs, display "Error"
    }
}

// function to delete the last character from the display 
function deleteDisolay() {
    input.value -= display.value
    // Remove the last character from the display value 

}

//            Thank you! 
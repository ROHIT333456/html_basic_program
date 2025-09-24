let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click',(e) =>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.Value = string;
        }
        else if(e.target.innerHTML == 'AC'){

        
            string = "";
        input.Value= string;
        }
        else{
            string += e.target.innerHTML;
            input.Value = string;
        }
        
    })
})
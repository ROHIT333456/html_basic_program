const quesAns = [
    [ " 4 + 2 ? " , "1" , "5" , "6" , "3" , "3" ] ,
    [ " 4 - 2 ? " , "2" , "5" , "3" , "6" , "1" ] ,
    [ " 4 * 4 ? " , "1" , "15" , "16" , "3" , "3" ] , 
    [ " 4 / 4 ? " , "1" , "5" , "6" , "0" , "1" ] ,
    [ " 4 % 2 ? " , "0" , "5" , "6" , "3" , "1" ]
];

let x = 0;
let score = 0 ;
let right_ans = 0 ;
let wrong_ans = 0 ;

function printQA () {
    document.getElementById("ques").innerHTML = quesAns[x][0] ;
    document.getElementById("a_text").innerHTML = quesAns[x][1] ;
    document.getElementById("b_text").innerHTML = quesAns[x][2] ;
    document.getElementById("c_text").innerHTML = quesAns[x][3] ;
    document.getElementById("d_text").innerHTML = quesAns[x][4] ;
}

printQA();

function submit(ans) {

    if ( ans == quesAns[x][5] ) {
        right_ans++ ;
        score = score + 5 ;
    } else {
        wrong_ans++ ;
    }

    if ( x == quesAns.length -1 ) { 
        document.getElementById("quizend").innerHTML = `Quiz End!`;
        document.getElementById("score").innerHTML = ` Score :${score}`;
        document.getElementById("right").innerHTML = ` Right Answer :${right_ans}`;
        document.getElementById("wrong").innerHTML = ` Wrong Answer :${wrong_ans}`;


        document.getElementById("a_text").style.display = "none";
        document.getElementById("b_text").style.display = "none";
        document.getElementById("c_text").style.display = "none";
        document.getElementById("d_text").style.display = "none";
        document.getElementById("box").style.display = "none";
    } else {
        ++x ;
        printQA();
    }

}
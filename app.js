var qp = document.getElementById("qp")
var credit = document.getElementById("ch")
var result = document.getElementById("output")
var subjects = document.getElementById("subjects")

function calculate(){
    if(qp.value=="" || credit.value=="" || subjects.value==""){
        // alert("Kindly Enter correct information")
         Toastify({
                text: "Enter your data",
                duration: 2000,
                newWindow: true,
                gravity: "top",
                position: "center", 
                style: {
                    background: "linear-gradient(to right, #eb0808ff, #e30b0bff)",
                },
                // onClick: function () { } // Callback after click
            }).showToast();
           
            }
    else{
    try{
         if(subjects.value>20  || subjects.value<=0){
                Toastify({
                text: "Invalid Subjects",
                duration: 2000,
                newWindow: true,
                gravity: "top",
                position: "center", 
                style: {
                    background: "linear-gradient(to right, #eb0808ff, #e30b0bff)",
                },
                // onClick: function () { } // Callback after click
            }).showToast();
            }
            else if(qp.value>subjects.value*12 || qp.value<=0){
                Toastify({
                text: "Invalid Quality Points",
                duration: 2000,
                newWindow: true,
                gravity: "top",
                position: "center", 
                style: {
                    background: "linear-gradient(to right, #eb0808ff, #e30b0bff)",
                },
                // onClick: function () { } // Callback after click
            }).showToast();
            
            }
            else if(credit.value>subjects.value*3 || credit.value<subjects.value*3){
                Toastify({
                text: "Invalid Credit Hours",
                duration: 2000,
                newWindow: true,
                gravity: "top",
                position: "center", 
                style: {
                    background: "linear-gradient(to right, #eb0808ff, #e30b0bff)",
                },
                // onClick: function () { } // Callback after click
            }).showToast();
            }
        // else if(credit.value<){
        //         Toastify({
        //         text: "Invalid Credit Hours",
        //         duration: 2000,
        //         newWindow: true,
        //         gravity: "top",
        //         position: "center", 
        //         style: {
        //             background: "linear-gradient(to right, #eb0808ff, #e30b0bff)",
        //         },
        //         // onClick: function () { } // Callback after click
        //     }).showToast();
        //     }
        else{
    console.log(result)
    result.innerText = "Your CGPA is : "+ qp.value/credit.value
    }
}
    catch(e){
        alert(e)
    }
}
}
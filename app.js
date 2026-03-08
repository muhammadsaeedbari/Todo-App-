
//previousSibling => get previous element sibling
// parentNode => get parent of element
//text content => change content of text node

//console.log('hello')
// var pass = document.getElementById('pass')


// function login(){
// console.log(pass.value.length);
// if(pass.value.length > 8){

// }else {
//     alert('password atleast 8 characters long')
// }
// }


var taskInp = document.getElementById('taskInp')
var list = document.getElementById('list')
taskInp = taskInp.toUpperCase()    

// var li;
//document.body.style.overflowY = "none"

 
function addTodo(){
  
    if (taskInp.value == "") {
        alert("Enter Task");
        return; // Stop the function here
    }
    console.log(taskInp.value.toUpperCase())
    
    // //create li element
    var li = document.createElement('li')
    
    li.style.padding = "10px" 
    
    //create a div for checkbox  
    var NumberCheckbox = document.createElement('div')
    var check  = document.createElement("input")
    check.setAttribute('class', 'order-first'); 
    check.setAttribute('type' , 'checkbox')
    check.style.marginRight = "10px"; 
    check.style.height = "20px"
    check.style.width = "20px"
    
    var liTxt = document.createTextNode(taskInp.value.toUpperCase())
    var txtBox = document.createElement("textbox")
    txtBox.style.border = "0px"
    txtBox.style.display = "flex"
    txtBox.style.flexGrow = "1";
    txtBox.style.flexShrink = "0";
    txtBox.style.alignItems = "center"
    txtBox.style.width = "auto"
    txtBox.style.gap = "100px"
    txtBox.style.marginLeft = "10px"
    taskInp.value = ""


    li.setAttribute('class', 'd-flex w-100 fs-5 fw-bold justify-content-between p-1 align-items-center list-group-item mt-1')
    li.setAttribute('id', 'item')
    
    var prioritybtn = document.createElement("button")
    
    prioritybtn.innerText = "Raise Priority"

    prioritybtn.setAttribute("onclick" , "up(this)")
    prioritybtn.setAttribute('class', 'try')
    prioritybtn.style = '';
    var btnDiv = document.createElement('div')
    btnDiv.setAttribute('class', 'd-flex gap-2')

    //Purchased
    var purshaseditem = document.createElement('button')
    purshaseditem.innerText = "Done"

    purshaseditem.setAttribute('class', 'btn btn-success ')
    purshaseditem.setAttribute('onClick', "PurchasedTodo(this)")



    //create buttons
    var editBtn = document.createElement('button')
    editBtn.innerText = "Edit Item"
    editBtn.setAttribute('class', 'btn btn-info flex-shrink-0')
    editBtn.setAttribute('onClick', "editTodo(this)")

    
    //Delete Button
    var delBtn = document.createElement('button')
    delBtn.innerText = "Delete Item"
    delBtn.setAttribute('class', 'btn btn-danger flex-shrink-0')
    //SET onclick attribut
    //this => curernt execution ya reference element
    delBtn.setAttribute('onClick', "deleteTodo(this)")

    //Creating Checkbox
    var NumberCheckbox = document.createElement('div')
    NumberCheckbox.style.marginLeft = "10px"
    // //append child li to ul
    list.appendChild(li)
    
    NumberCheckbox.appendChild(check)
    txtBox.appendChild(liTxt)
    li.appendChild(txtBox)
    li.appendChild(btnDiv)
    btnDiv.appendChild(prioritybtn)
    btnDiv.appendChild(purshaseditem)
    btnDiv.appendChild(editBtn)
    btnDiv.appendChild(delBtn)
    li.appendChild(NumberCheckbox)
    
}

function up(btn){
    console.log("Hello Bublu")

    // targetting the parent of current button that is buttondiv
    // & parent of buttton div also we have moved to li.
    var li = btn.parentNode.parentNode;

    // we targetting the parent of li because to check the condition if there are multiple li or not
    // in ol. 
    var ol = li.parentNode;

    // now we find the pervious sibling of current node we are standing
    var previous = li.previousElementSibling;

    if (previous) {
        // li is the current element div and previous is the sibling what we have to change
        ol.insertBefore(li, previous);
    } else {
        console.log("Already at the top!");
    }
    
}

function PurchasedTodo(val){
    //console.log("item already purchased")
    var x =val.parentNode.previousElementSibling;
    if (x.style.textDecorationLine === "line-through") {
        val.innerText = "Not Done"
        x.style.textDecoration = "none";
    }
    else
        {
            val.innerText = "Done"
            x.style.textDecoration = "line-through";
            x.style.textDecorationThickness = "3px"
            
    }
}

function deleteTodo(ele){
    //console.log('chala', ele.parentNode.parentNode)
    var li = ele.parentNode.parentNode
    li.remove()
}


function editTodo(e){
    //console.log('edit',e.parentNode.previousSibling)
    var userpro = prompt('Enter item to update')
    userpro = userpro.toLocaleUpperCase();
    e.parentNode.previousSibling.textContent = userpro

}

//var allItems = document.getElementById("allItems")

function deleteSelected() {
    // Get all list items
    var items = list.getElementsByTagName('li');
    
    // Loop backwards through the list 
    // (Backwards is safer when removing elements live)
    for (var i = items.length - 1; i >= 0; i--) {
        var currentLi = items[i];
        
        // Find the checkbox inside this specific li
        var checkbox = currentLi.querySelector('input[type="checkbox"]');
        
        // If it exists and is checked, remove the li
        if (checkbox && checkbox.checked) {
            currentLi.remove();
        }
    }
}



function deleteList(){
    list.innerText = ""
}


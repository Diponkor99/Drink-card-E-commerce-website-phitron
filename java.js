let allDatachack=[];
fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita`)
.then(res=>res.json())
.then(data=>{
    allDatachack=data.drinks
    allDataLoade(allDatachack)})

const allDataLoade=(data)=>{
 console.log(data);
data.forEach(data=>{
    
     const alldataContainer=document.getElementById('alldataContainer');
     
 const AddDiv=document.createElement('div');
 AddDiv.classList.add('Allcard')
 AddDiv.innerHTML=`
 <img class="imgContainer" src=${data.strDrinkThumb} alt="" >
<h3 class=" h5 f1 p-1" >Name: ${data.strGlass} </h3>
<h4 class="divh4 h6">Cetegory: ${data.strCategory} </h4>
<p class="divp">${data.strInstructions.slice(0,35)} </p>


<button onclick="handelMadal('${data.strDrinkThumb}', '${data.strGlass}','${data.strCategory}','${data.strInstructions}')" id ="modal" type="button" class=" btn1" data-bs-toggle="modal" data-bs-target="#exampleModal">Details</button> 

<button onclick="handelAddCard('${data.strDrinkThumb}', '${data.strGlass}','${data.idDrink}')" class="btn2">Add Card</button>

`
 alldataContainer.appendChild(AddDiv)
})
}
//Search ar kaj funtion .....
const handelSearch=()=>{
    document.getElementById('alldataContainer').innerHTML=""
    const inputfild=document.getElementById('inputfild').value.toLowerCase();
    console.log(inputfild)
    const data=allDatachack.filter(data=>data.strGlass.toLowerCase().includes(inputfild))
    if(data.length==0){
    const alldataContainer=document.getElementById('alldataContainer');
    alldataContainer.innerHTML=`
    <h1>Data Not Found !!</h1>`
    }
    else{
        console.log(data)
        allDataLoade(data)
    }}

//Add card ar kaj...
let addcardloaddata=[];
let counts=document.getElementById('count').innerText=0;
const handelAddCard=(img, name,id)=>{
    // ai data ki agay add kora acy kina ta chack korar funtion
    // console.log(addcardloaddata.length)
    if(addcardloaddata.length >3){
        
         alert("Already 04 Card Add")
         return
    }
    else if(addcardloaddata.includes(id)){
        alert("Already card add")
        return
    }
    addcardloaddata.push(id);
    // console.log(addcardloaddata)


     counts+=1;//cound system add
    document.getElementById('count').innerText=counts
     const addcetegory=document.getElementById('addcetegory');//Add card system...
     const addcardDIV=document.createElement('div');
     addcardDIV.classList.add("addcardDIV")
     addcardDIV.innerHTML=`
     <h4>${counts}</h4>
     <img class="AddCordImg" src=${img} alt="">
     <h5 class="Addcardname">${name}</h5>
     
     `
addcetegory.appendChild(addcardDIV)
    //  console.log(addcetegory)
}

//add modal card dispalay....
const handelMadal=(img,name, cetegory,instructions)=>{
        console.log(name)
    const modelmin=document.getElementById('modelmin');
    modelmin.innerHTML=`
     <img class="imgmodal" src=${img} alt="" >
<h3 class=" h5 f1 p-1" >Name: ${name} </h3>
<h4 class="divh4 h6">Cetegory: ${cetegory} </h4>
<p class="divp">${instructions} </p>

    `

}


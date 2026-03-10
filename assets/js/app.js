const bodycontrol=document.getElementById("body");
const titlecontrol=document.getElementById("title");
const postform=document.getElementById("postform");
const userIdcontrol=document.getElementById("uesrid");
const postcontainer=document.getElementById("postcontainer");
const updatebtn=document.getElementById("updatebtn");
const addbtn=document.getElementById("addbtn");


const BASE_URL =`https://jsonplaceholder.typicode.com`;
const POST_URL=`${BASE_URL}/posts`;



function snackbar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:2500
    })
}
let postArr=[]
function onsumbmithandler(eve){    
    eve.preventDefault();
    let post_obj={
        title:titlecontrol.value,
        body:bodycontrol.value,
        userId:userIdcontrol.value,
    }
    console.log(post_obj);
     spinner.classList.remove("d-none");
    let xml=new XMLHttpRequest();
    xml.open("POST",POST_URL,true);
    xml.send(JSON.stringify(post_obj));
    xml.onload=function(){
        if(xml.status>=200 && xml.status<=299){
            let res=JSON.parse(xml.response);
            postform.reset();
            let col=document.createElement("div");
            col.className="col-md-4 mb-4";
            col.id=res.id;
            col.innerHTML=`<div class="card h-100">
        <div class="card-header">
          <h3>${post_obj.title}</h3>
        </div>

        <div class="card-body">
          <p>${post_obj.body}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
          <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
          <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
        </div>
      </div>`
      
      postcontainer.prepend(col);
      spinner.classList.add("d-none");
        }else{
            console.log("something went wrong")
            spinner.classList.add("d-none");
        }
    }
}

fetchPost()
function fetchPost(){
spinner.classList.remove("d-none");
let xhr=new XMLHttpRequest();
xhr.open("GET",POST_URL,true);
xhr.send();
xhr.onload=function(){
    if(xhr.status>=200 && xhr.status<=299){
       let postArr= JSON.parse(xhr.response);
        creatCards(postArr);
        spinner.classList.add("d-none");
    }else{
        snackbar("something went wrong","error");
        spinner.classList.add("d-none");
    }
}
}

function creatCards(arr){
    let result="";
    for(let i=arr.length-1;i>=0;i--){
        result+=`<div class="col-md-4 mb-4" id="${arr[i].id}">
      <div class="card h-100">
        <div class="card-header">
          <h3>${arr[i].title}</h3>
        </div>

        <div class="card-body">
          <p>${arr[i].body}</p>
        </div>

        <div class="card-footer d-flex justify-content-between">
          <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
          <button onclick="onremove(this)" class="btn btn-sm btn-outline-danger">remove</button>
        </div>
      </div>
    </div>`
    }
    postcontainer.innerHTML=result
}

function onremove(eve){
    let remove_id=eve.closest(".col-md-4").id;
    let getconfirm=confirm(` are u want to remove ${remove_id}`);
    if(getconfirm){
        let remove_url=`${BASE_URL}/posts/${remove_id}`;
        let xhr=new XMLHttpRequest();
        xhr.open("DELETE",remove_url,true);
        xhr.send()//we wont send body here we will send params(id);
        xhr.onload=function(){
            if(xhr.status>=200 && xhr.status<=299){
                eve.closest(".col-md-4").remove();
               snackbar(`the post with id ${remove_id} is removed successfully !!!`,"success")
            }else{
                console.log("something went wrong");
            }
        }
       
    }
}
function onEdit(eve){
    let Edit_id=eve.closest(".col-md-4").id;
    localStorage.setItem("Edit_id",Edit_id);
    let EDIT_url=`${BASE_URL}/posts/${Edit_id}`
    spinner.classList.remove("d-none");
    let xhr=new XMLHttpRequest();
    xhr.open("GET",EDIT_url,true);
    xhr.send(null);
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<=299){
           let EDIT_obj= JSON.parse(xhr.response);
           titlecontrol.value=EDIT_obj.title;
           bodycontrol.value=EDIT_obj.body;
           userIdcontrol.value=EDIT_obj.userId;
           updatebtn.classList.remove("d-none");
           addbtn.classList.add("d-none");
            spinner.classList.add("d-none");
        }else{
            spinner.classList.add("d-none");
        }
    }

}

function onupdate(eve){
    let UPDATE_ID=localStorage.getItem("Edit_id");
    localStorage.removeItem("Edit_id");
    spinner.classList.remove("d-none");
    let UPDATE_OBJ={
        title:titlecontrol.value,
        body:bodycontrol.value,
        userId:userIdcontrol.value,
        id:UPDATE_ID
    }

    let UPDATE_URL=`${BASE_URL}/posts/${UPDATE_ID}`;
    let xhr=new XMLHttpRequest();
    xhr.open("PATCH",UPDATE_URL,true)
    xhr.send(JSON.stringify(UPDATE_OBJ));
    xhr.onload=function(){
        if(xhr.status>=200 && xhr.status<=299){
           let res= JSON.parse(xhr.response);
            postform.reset();
            let col=document.getElementById(UPDATE_ID);
            let h3=col.querySelector(".card-header h3");
            let p=col.querySelector(".card-body p");
            h3.innerText=UPDATE_OBJ.title;
            p.innerText=UPDATE_OBJ.body;
            updatebtn.classList.add("d-none");
            addbtn.classList.remove("d-none");
            spinner.classList.add("d-none");
          snackbar(`the post is updated succesfully with id ${UPDATE_ID}`)
        }
    }

}

updatebtn.addEventListener("click",onupdate)
postform.addEventListener("submit",onsumbmithandler)
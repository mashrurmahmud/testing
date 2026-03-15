
let cancel = document.querySelector('.cancel');
let offer = document.querySelector('.offer');
let body = document.querySelector('body');
let login_pop = document.querySelector('.login-pop');
let login = document.querySelector('.login');
let log_cancel = document.querySelector('.log_cancel');
let button = document.querySelector('.bbutton')
let count = 10;
const container = document.querySelector('.cards');



log_cancel.addEventListener('click', function(){
    login_pop.classList.toggle('show');
    body.classList.toggle('new_element');
})


function showMore(){
   

   if(count<30){
     count+=10;
     button.innerText='See Less'
   }
   else{
      count=10; 
      button.innerText='See More'
   
    
   }

   getdata()



}

function showLess(){
    


}







login.style.cursor='pointer';


cancel.addEventListener('click', ()=>{
    offer.classList.remove('show')
    offer.classList.add('hide')
    
});

login.addEventListener('click', ()=>{
    login_pop.classList.toggle('show');
    body.classList.toggle('new_element');
    
});


setTimeout(()=>{
    offer.classList.add('show');
},2000);

const url = `https://dummyjson.com/products`

async function createApi() {
    
    try{
        const response = await fetch(url);
        const data = await response.json();
        console.log(data)
        return data
        

    }catch(err){
        console.log(err)
    }
    
}


 function createData(data) {
   
    return `
      <div class=shadow-lg>
         
         
         <img src='${data?.images[0]}' class='w-full'/>
         <h1 class='text-xl'>${data?.title}</h1>

      </div>
    `
    
}


async function getdata() {
    const data = await createApi();
    let split_data = data.products;
    const container = document.querySelector('.cards');
    container.innerHTML = "";
    
    split_data.slice(0,count).map(sp => {
    
        
        
        container.innerHTML += createData(sp);
        return container;
        
    });
    
    
    

    
    
}





getdata()



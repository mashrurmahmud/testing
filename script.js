const url = `https://dummyjson.com/products`;

async function createApi() {
    try{
        let response = await fetch(url);
        const data = await response.json();
        console.log(data);
        
        return data;

    }catch(err){
        console.log(err)

    }
    
}


 function createdata(data) {

    return `
    <h1 class='text-2xl bg-red-500 font-bold'>${data?.email}</h1>
    <p class='text-red-500'>We are all backed up</p>
    
    `

    
}


const displayData = async()=>{
    const container = document.querySelector('.container');
    try{
       
        let fetchdata = await createApi();
        let productData = fetchdata.products;
        let cardHtml = productData.map(fe=> createdata(fe));
        container.innerHTML=cardHtml.join('');

        

    }catch(err){
        container.innerHTML=`<p>Sorry loading problem</p>`
    }
}

displayData()



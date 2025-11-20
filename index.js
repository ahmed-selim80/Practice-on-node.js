const http = require("http");
const url = require("url");
const fs = require("fs")
const slugify = require("slugify");;
const replaceTemplate = require(`${__dirname}/modules/replaceCard`);

// reading the data
const data = fs.readFileSync(`${__dirname}/dev-data/data.json` , "utf-8");
const dataObj = JSON.parse(data).items;
const dataObjSlugs = dataObj.map(el => slugify(el.name ,{lower:true}));
console.log(dataObjSlugs);

// reading the templates
const overview = fs.readFileSync(`${__dirname}/templates/template_overview.html` , "utf-8");
const templateCard = fs.readFileSync(`${__dirname}/templates/template_card.html` , "utf-8");
const templateProduct = fs.readFileSync(`${__dirname}/templates/template_product.html` , "utf-8");



const server = http.createServer((req , res)=>{
    const {pathname , query} = url.parse(req.url , true);
    
    if(pathname == "" || pathname == "/" || pathname == "/overview"){
        res.writeHead(200 , {
        "content-type": "text/html"
        })

        const products = dataObj.map(el => replaceTemplate(el , templateProduct)).join(" ");
        const output = overview.replaceAll("{%PRODUCTS%}" , products);
        
        res.end(output);
    }

    else if(pathname == "/product"){
        res.writeHead(200 , {
        "content-type": "text/html"
        })

        const product = replaceTemplate(dataObj[query.id] , templateCard);
        
        res.end(product);
    }

    else if(pathname == "/api"){
        res.writeHead(200 , {
        "content-type": "application/json"
        })

        res.end(data);
    }

    else{
        res.writeHead(200 , {
        "content-type": "text/html"
        })

        res.end('<h1>PAGE DOES NOT EXIST</h1>');
    }
})

server.listen(8000 , "127.0.0.1" , ()=>{
    console.log("started listening on port 8000");
})


const http=require('http');
const url=require('url');
const https=require('https');
const { error } = require('console');
const server=http.createServer((req,res)=>{
    const parsedurl=new URL(req.url,`http://${req.headers.host}`);
    if(parsedurl.pathname=='/'){
        res.writeHead(200,{
            'Content-Type':'text/html'
        });
        res.end(`  <!Doctype html>
            <head>
            <style>
            * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    min-height: 100vh;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    display: flex;
    justify-content: center;
    align-items: center;
}

.app {
    width: 350px;
    min-height: 600px;
    background: white;
    border-radius: 30px;
    padding: 25px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.25);
    text-align: center;
}

h1 {
    color: #333;
    margin-bottom: 25px;
}

input {
    width: 100%;
    padding: 14px;
    border: 2px solid #ddd;
    border-radius: 12px;
    font-size: 16px;
    margin-bottom: 15px;
}

input:focus {
    outline: none;
    border-color: #4facfe;
}

button {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 12px;
    background: #4facfe;
    color: white;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background: #2196f3;
}

.flag {
    width: 180px;
    border-radius: 12px;
    margin: 20px 0;
    box-shadow: 0 5px 15px rgba(0,0,0,0.15);
}

.info {
    text-align: left;
    margin-top: 20px;
}

.info p {
    background: #f5f7fa;
    padding: 12px;
    margin: 10px 0;
    border-radius: 10px;
    font-size: 15px;
}

a {
    display: inline-block;
    margin-top: 20px;
    text-decoration: none;
    color: #4facfe;
    font-weight: bold;
}
    </style>
    </head>
            <body>
           <div class="app">
    <h1>GIT HUB INFO</h1>

    <form action="/git" method="GET">
        <input
            type="text"
            name="user"
            placeholder="Enter User name"
        >

        <button type="submit">
            Search
        </button>
    </form>
</div>
            </body>
            </html>`);
        }
        if(parsedurl.pathname=="/git"){
            let USERNAME=parsedurl.searchParams.get("user");
            const apireq=https.get(`https://api.github.com/users/${USERNAME}`,{
                headers:
                {
                    'User-Agent':'node.js'
                }
            }, 
                    
                    (apires)=>{
                let data='';
                apires.on("data",(chunks)=>{
                    data+=chunks;
                });
                apires.on('end',()=>{
                let result=JSON.parse(data);
                let username=result.login||"N/A";
                let name=result.name||"N/A";
                let bio=result.bio||"N/A";
                let followers=result.followers||"N/A";
                let following=result.following||"N/A";
                let resp=result.public_repos||"N/A";
                let profile=result.avatar_url||"N/A";
                let link=result.html_url||"N/A";
                res.writeHead(200,{
                    'Content-Type':'text/html'
                });
                res.end(`  <!DOCTYPE html>
                    <html>
                    <head>
                        <title>GitHub Profile</title>
                        <style>
                            body{
                                font-family:Arial;
                                background:#0f172a;
                                color:white;
                                display:flex;
                                justify-content:center;
                                align-items:center;
                                min-height:100vh;
                            }

                            .card{
                                background:#1e293b;
                                padding:25px;
                                border-radius:15px;
                                width:350px;
                                text-align:center;
                                box-shadow:0 10px 30px rgba(0,0,0,0.5);
                            }

                            img{
                                width:120px;
                                border-radius:50%;
                                margin-bottom:15px;
                            }

                            a{
                                color:#38bdf8;
                                text-decoration:none;
                            }
                        </style>
                    </head>
                    <body>

                        <div class="card">
                            <img src="${profile}" />

                            <h2>${name}</h2>
                            <p>${username}</p>
                            <p>${bio}</p>

                            <hr>

                            <p>Followers: ${followers}</p>
                            <p>Following: ${following}</p>
                            <p>Repos: ${resp}</p>

                            <a href="${link}" target="_blank">
                                View GitHub Profile
                            </a>

                            <br><br>
                            <a href="/">Search Again</a>
                        </div>

                    </body>
                    </html>`);
                });
            });
              apireq.on("error",(err)=>{
                res.end("API Error");
              });
              apireq.end();
            }
})
server.listen(3000,()=>{
    console.log("server 4.0 started");
});

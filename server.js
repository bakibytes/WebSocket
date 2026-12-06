import http from "node:http";
import { WebSocketServer } from 'ws'
import path from "node:path";
import fs from "node:fs/promises";

const PORT = process.env.PORT ?? 8000;


const httpServer = http.createServer(async (req, res) => {

    //idea: the idea behind this is to send a interactive file to the user 


    const indexFile = await fs.readFile(path.resolve("./index.html"), "utf-8");
    res.setHeader('Content-Type', 'text/html')
    return res.end(indexFile)
});  // if the request is simple HTTP request then that request will be handle by this httpserver
const wsServer = new WebSocketServer({ server: httpServer }) // this means now when the client sends a upgrade request to make this a websocket connection then this server will take care of that


// note: when the websocket clinet is connected to the server.. this here it is a instance of websocket server. now this handle all the stuff(mtlb an iske ander sara kaam hoga)
wsServer.on("connection", (websocket) => { // here the connection is made which stays open 
    console.log("Websocket connection....")

    // hack: when the frontend(client) sends me a message the simple log that message
    websocket.on("message", (data) => {
        console.log("Message from the cleint :- ", data.toString());

        //idea: broadcast the message to all the clients that are connected to the socket sevrer
        wsServer.clients.forEach((client) => {
            client.send(data.toString())
        })
    })
})


httpServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

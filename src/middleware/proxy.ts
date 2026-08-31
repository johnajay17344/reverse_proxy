import http from "node:http"
import { Request, Response } from "express"

 export const forwardTo = (req: Request, res: Response, target: {
  host: string;
  port:number
}) => {
  const outgoingRequest = http.request({
  host: target.host,
  port: target.port,
  path: req.originalUrl,        
  method: req.method,   
  headers: req.headers
})
  req.pipe(outgoingRequest)

  outgoingRequest.on("response", (backendResponse) => {
    res.writeHead(backendResponse.statusCode||500,backendResponse.headers)
backendResponse.pipe(res)
  })

  outgoingRequest.on("error", (err) => {
    console.log("proxy-error", err.message)
    if (!res.headersSent) { res.writeHead(502, { "content-type": "application-json" }) }
    res.end(JSON.stringify({message:"Bad Gateway"}))
  })
  outgoingRequest.setTimeout(5000, () => {
    outgoingRequest.end(JSON.stringify({
    message:"BadGateway"
  }))
  })
}

import {Serwist,NetworkOnly} from "serwist"
const sw=new Serwist({
 precacheEntries:[{url:"/offline.html",revision:"1"}],
 fallbacks:{entries:[{url:"/offline.html",matcher:({request})=>request.mode==="navigate"}]},
 clientsClaim:true,skipWaiting:true,
 runtimeCaching:[{matcher:({request})=>request.mode==="navigate",handler:new NetworkOnly()}]
})
sw.addEventListeners()

import officeBundle from "./office-bundle.generated.mjs";
import {supabaseStorage} from "./supabase-storage.mjs";
import {portfolio} from "./portfolio.mjs";

export default {
  fetch(request,env){
    if(new URL(request.url).pathname==="/office-viewer.js"){
      const allowed=request.method==="GET"||request.method==="HEAD";
      return new Response(request.method==="GET"?officeBundle:null,{
        status:allowed?200:405,
        headers:{"content-type":"text/javascript; charset=utf-8","x-content-type-options":"nosniff",
          "cache-control":"private, max-age=3600",allow:"GET, HEAD"}
      });
    }
    const storage = supabaseStorage(env);
    return portfolio(request,storage ? {...env, BUCKET:storage} : env)||new Response("Not found.",{status:404,headers:{"cache-control":"no-store","x-content-type-options":"nosniff"}});
  }
};

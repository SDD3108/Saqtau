import fs from "node:fs";
import path from "node:path";
const root=process.cwd();
if(!fs.existsSync(path.join(root,"app"))||!fs.existsSync(path.join(root,"package.json")))throw Error("Run inside front-end, where app/ and package.json are located.");
const configs=["next.config.mjs","next.config.js","next.config.ts"].filter(x=>fs.existsSync(x));
if(configs.length>1||configs.includes("next.config.ts"))throw Error("Merge withSaqtauDoctor into the existing config manually; no files changed.");
const filename=configs[0];
const original=filename?fs.readFileSync(filename,"utf8"):"";
if(filename&& !original.includes("withSaqtauDoctor")&&!original.includes("export default"))throw Error("CommonJS config detected. Merge withSaqtauDoctor manually; no files changed.");
if(!original.includes("withSaqtauDoctor")){
 if(filename){const backup=filename.replace(/\.(mjs|js)$/,".before-doctor.$1");if(fs.existsSync(backup))throw Error("Config backup already exists; inspect it before retrying.");fs.renameSync(filename,backup);fs.writeFileSync(filename,`import original from "./${backup}";\nimport {withSaqtauDoctor} from "./saqtau-doctor.config.mjs";\nexport default withSaqtauDoctor(original);\n`);}
 else fs.writeFileSync("next.config.mjs",'import {withSaqtauDoctor} from "./saqtau-doctor.config.mjs";\nexport default withSaqtauDoctor({});\n');
}
const p=JSON.parse(fs.readFileSync("package.json","utf8"));
const required={axios:"^1.20.0","class-variance-authority":"0.7.1",clsx:"2.1.1","lucide-react":"^1.31.0",qrcode:"^1.5.4","radix-ui":"^1.6.7","tailwind-merge":"3.6.0",zod:"^3.25.76"};
p.dependencies ||= {};
for(const [name,version]of Object.entries(required))if(!p.dependencies[name]&&!p.devDependencies?.[name])p.dependencies[name]=version;
if(!fs.existsSync("package.before-doctor.json"))fs.copyFileSync("package.json","package.before-doctor.json");
fs.writeFileSync("package.json",JSON.stringify(p,null,2)+"\n");
console.log("Configured Saqtau Dr. Install dependencies with your usual package manager. Add variables from .env.doctor.example to your existing .env.local. Do not replace it.");

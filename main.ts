const f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',d=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+d.slice(0,-2)+'out',f.readFileSync(i+'/'+d,'utf8').replace(/^.*\n/,'').replace(/([A-Z])\1*/g,(m,c)=>m.length+c))

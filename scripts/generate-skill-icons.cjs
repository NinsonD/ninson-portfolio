const fs = require('node:fs');
const icons = require('simple-icons');
const names = ['React','Nextdotjs','Typescript','Javascript','Gsap','Tailwindcss','Nodedotjs','Express','Php','Laravel','Mongodb','Mysql','Git','Github','Vercel','Cpanel','Linux','Docker'];
const colors = {Nextdotjs:'F2F5FA',Express:'F2F5FA',Github:'F2F5FA',Vercel:'F2F5FA',Mysql:'75BBDD',Php:'A8ACEB',Typescript:'69ADFF',Linux:'F2F5FA',Docker:'69ADFF'};
fs.mkdirSync('public/skills', {recursive:true});
for (const name of names) {
  const icon = icons['si' + name];
  fs.writeFileSync(`public/skills/${icon.slug}.svg`, icon.svg.replace('<svg ', `<svg fill="#${colors[name] || icon.hex}" `));
}

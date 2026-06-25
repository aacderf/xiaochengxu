import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const miniRoot = path.join(root, "miniprogram");
const failures = [];

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if ([".git", "node_modules"].includes(entry.name)) {
      return [];
    }
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

for (const file of walk(root).filter((item) => item.endsWith(".json"))) {
  try {
    JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    failures.push(`JSON 无法解析: ${path.relative(root, file)} (${error.message})`);
  }
}

const appConfig = JSON.parse(
  fs.readFileSync(path.join(miniRoot, "app.json"), "utf8")
);

for (const page of appConfig.pages) {
  for (const extension of [".ts", ".json", ".wxml", ".wxss"]) {
    const file = path.join(miniRoot, `${page}${extension}`);
    if (!fs.existsSync(file)) {
      failures.push(`页面文件缺失: ${path.relative(root, file)}`);
    }
  }
}

for (const tab of appConfig.tabBar.list) {
  if (!appConfig.pages.includes(tab.pagePath)) {
    failures.push(`Tab 页面未注册: ${tab.pagePath}`);
  }
}

for (const file of ["index.ts", "index.json", "index.wxml", "index.wxss"]) {
  const fullPath = path.join(miniRoot, "custom-tab-bar", file);
  if (!fs.existsSync(fullPath)) {
    failures.push(`自定义 TabBar 文件缺失: ${file}`);
  }
}

const visibleFiles = walk(miniRoot).filter((item) =>
  [".ts", ".wxml", ".wxss"].includes(path.extname(item))
);

for (const wxmlFile of visibleFiles.filter((item) => item.endsWith(".wxml"))) {
  const tsFile = wxmlFile.replace(/\.wxml$/, ".ts");
  if (!fs.existsSync(tsFile)) continue;

  const wxml = fs.readFileSync(wxmlFile, "utf8");
  const source = fs.readFileSync(tsFile, "utf8");
  const handlers = [
    ...wxml.matchAll(/\b(?:bind|catch)[a-zA-Z]+="([A-Za-z_$][\w$]*)"/g)
  ].map((match) => match[1]);

  for (const handler of new Set(handlers)) {
    if (!source.includes(`${handler}(`)) {
      failures.push(
        `事件处理器缺失: ${path.relative(root, wxmlFile)} -> ${handler}`
      );
    }
  }
}

const bannedCopy = ["买答案", "代写", "代考", "刷课", "刷分"];
for (const file of visibleFiles) {
  const source = fs.readFileSync(file, "utf8");
  for (const phrase of bannedCopy) {
    if (source.includes(phrase)) {
      failures.push(`高风险文案: ${path.relative(root, file)} -> ${phrase}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(
  `校验通过: ${appConfig.pages.length} 个页面，${visibleFiles.length} 个界面源码文件，JSON 全部有效。`
);

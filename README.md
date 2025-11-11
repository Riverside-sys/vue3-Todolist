# Vue3 + TypeScript 任务清单项目

这是一个基于 Vue3 + TypeScript + Pinia + Element Plus + Axios 构建的简单待办任务管理应用。

## 功能简介
- 新增任务、删除任务、任务收藏
- 任务数据本地 mock，演示使用
- 响应式状态管理（Pinia）
- 基本组件拆分、样式美化

## 技术栈
- [Vue3](https://vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Element Plus Icons](https://element-plus.org/zh-CN/component/icon.html)
- [Axios](https://axios-http.com/)

## 安装依赖
```bash
pnpm install  # 或 npm install / yarn install
```

## 本地开发
```bash
pnpm dev  # 或 npm run dev / yarn dev
```

## 构建生产包
```bash
pnpm build
```

## 本地 Mock 数据
本项目示例数据存放于 `data/db.json`，如需持久化和模拟本地后端接口，推荐使用 [json-server](https://github.com/typicode/json-server)：

```bash
npm install -g json-server
json-server --watch data/db.json --port 3000
```
然后将接口地址替换为 `http://localhost:3000/tasks`

## 效果展示
![image-20251111171936156](C:\Users\WangSuwei\AppData\Roaming\Typora\typora-user-images\image-20251111171936156.png)






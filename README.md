# 进存销系统前端 (Vue 3)

基于 Vue 3 + Element Plus 的进存销管理系统前端

## 技术栈

- Vue 3
- Vue Router 4
- Element Plus
- Axios
- Vite

## 项目启动

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 配置

修改 `vite.config.js` 中的代理配置，指向后端服务：

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

## 功能

- 数据看板
- 产品管理
- 供应商管理
- 客户管理
- 采购管理
- 销售管理

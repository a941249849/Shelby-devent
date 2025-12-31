# Frontend - Aptos Todo DApp

这是 Aptos Todo DApp 的前端应用，使用 Next.js 14 和 React 18 构建。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **钱包**: Petra Wallet
- **SDK**: @aptos-labs/ts-sdk

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 构建生产版本

```bash
npm run build
npm start
```

## 环境变量

创建 `.env.local` 文件（可选）：

```env
NEXT_PUBLIC_APTOS_NETWORK=testnet
NEXT_PUBLIC_MODULE_ADDRESS=your_module_address
```

## 项目结构

```
frontend/
├── app/
│   ├── components/      # React 组件
│   │   ├── WalletProvider.tsx  # 钱包连接提供者
│   │   └── TodoList.tsx        # Todo 列表组件
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页
├── public/              # 静态资源
└── package.json         # 依赖配置
```

## 功能

- ✅ Petra Wallet 集成
- ✅ 连接/断开钱包
- ✅ 初始化 Todo List
- ✅ 创建待办事项
- ✅ 切换完成状态
- ✅ 删除待办事项
- ✅ 实时加载待办事项列表

## 使用说明

1. **安装 Petra Wallet**
   - 从 [petra.app](https://petra.app/) 下载并安装浏览器扩展

2. **连接钱包**
   - 点击 "Connect Wallet" 按钮
   - 在 Petra Wallet 中批准连接

3. **配置模块地址**
   - 在 "Module Address" 输入框中输入你部署的合约地址
   - 如果不输入，将使用你的钱包地址

4. **初始化**
   - 首次使用前，点击 "Initialize" 按钮初始化你的 Todo List

5. **使用**
   - 添加、完成、删除待办事项
   - 所有操作都需要在钱包中确认交易

## 开发

### 代码规范

- 使用 TypeScript 严格模式
- 遵循 React Hooks 最佳实践
- 使用函数式组件
- 保持组件简洁和可复用

### 调试

在浏览器开发者工具中查看控制台日志，所有错误和交易信息都会记录在那里。

## 部署

### Vercel

最简单的方式是使用 Vercel：

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量（如果需要）
4. 部署

### 其他平台

你也可以使用 Netlify、AWS Amplify 或其他支持 Next.js 的平台进行部署。

## 故障排除

### 钱包连接失败

- 确保已安装 Petra Wallet 扩展
- 检查钱包是否已解锁
- 尝试刷新页面

### 交易失败

- 确保账户有足够的 APT 支付 gas 费用
- 检查网络连接
- 查看浏览器控制台的错误信息

### 模块地址错误

- 确保输入的地址是正确的
- 确保合约已部署到当前网络（testnet/mainnet）
- 检查地址格式是否正确


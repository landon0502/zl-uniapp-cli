# uni-app Vue3 基础模板

基于 **Vue 3 + uni-app + Vite + Pinia + uv-ui + UnoCSS** 的移动端项目模板，支持 H5、微信小程序、支付宝小程序、App 等多端运行。

项目当前包含登录、首页、个人中心、图片裁剪等基础页面，以及请求封装、路由鉴权、环境切换、Mock、埋点、OSS 上传等基础设施。

## 1. 技术栈

| 类别       | 技术                                        | 版本                         | 说明                                      |
| ---------- | ------------------------------------------- | ---------------------------- | ----------------------------------------- |
| 框架       | Vue                                         | 3.5.26                       | Composition API / `<script setup>`        |
| 跨端框架   | uni-app                                     | 3.0.0-alpha-4080720251125001 | H5 / 小程序 / App 多端                    |
| 构建工具   | Vite                                        | 5.2.8                        | 开发与构建                                |
| 状态管理   | Pinia                                       | ^3.0.3                       | `src/store`                               |
| UI 组件库  | uv-ui                                       | 通过 uni_modules 集成        | `uv-*` 组件                               |
| 原子化 CSS | UnoCSS                                      | ^66.10.5                     | `@uni-helper/unocss-preset-uni`           |
| CSS 预处理 | Sass                                        | 1.26.0                       | SCSS                                      |
| 路由       | w-router                                    | uni_modules 集成             | 拦截器 + 页面参数 + TabBar 识别           |
| 图表       | ECharts                                     | ^6.0.0                       | 配合 `lime-echart`                        |
| 分页列表   | z-paging                                    | ^2.8.8                       | 下拉刷新 + 触底加载                       |
| 日期处理   | dayjs                                       | ^1.11.18                     | 轻量日期库                                |
| 精度计算   | decimal.js                                  | ^10.6.0                      | 坐标 / 精度计算                           |
| 工具库     | lodash                                      | ^4.17.21                     | 通用工具函数                              |
| 其他       | qs / js-md5 / tiny-pinyin / uuid / vue-i18n | -                            | 按需使用（`vue-i18n` 已安装但当前未接入） |
| Mock       | better-mock                                 | ^0.3.7                       | 仅开发环境、非 APP 端                     |
| 代码规范   | ESLint + Prettier                           | -                            | ESLint 通过 Vite 插件参与构建             |
| 单元测试   | Vitest + jsdom                              | ^3.2.4                       | `__test__`                                |

要求：Node.js >= 18，推荐 pnpm >= 9（npm 亦可）。

## 2. 目录结构

```text
app/
├── .env                          # 通用环境变量（各环境 BaseURL 等）
├── .env.development              # 开发环境：VITE_REQUEST_ENV='fat'
├── .env.production               # 生产环境：VITE_REQUEST_ENV='pro'
├── .npmrc                        # npm 镜像源
├── .prettierignore
├── .vscode/settings.json
├── __test__/                     # Vitest 单元测试
│   ├── router.test.js
│   └── utils.test.js
├── config/                       # Vite 配置
│   ├── vite.base.js              # 基础配置（插件、UnoCSS、页面生成）
│   ├── vite.dev.js               # 开发配置（代理、sourcemap）
│   └── vite.pro.js               # 生产配置（terser、去 console）
├── eslint.config.mjs             # ESLint Flat Config
├── index.html                    # H5 入口
├── jsconfig.json                 # @ 别名等编辑器配置
├── package.json
├── prettier.config.mjs
├── testSetup.js                  # Vitest setup（jest-dom）
├── uno.config.js                 # UnoCSS 配置
├── vite.config.js                # 按 NODE_ENV 选择 config/vite.dev|pro
├── vitest.config.js
└── src/
    ├── api/                      # 接口定义
    │   ├── common.js             # OSS Token、高德地址/区域、App 升级、业务编码
    │   ├── test.js               # 示例/测试接口
    │   └── user.js               # 登录、用户信息
    ├── assets/
    │   ├── images/               # 图标、空状态、背景图等
    │   └── app-logo.png
    ├── auth/user.js              # isLogin（读取 Storage 中的 Authorization）
    ├── components/               # 业务组件，easycom 自动注册
    ├── composables/              # 组合式函数（Hooks）
    │   ├── app/                  # 应用级：初始化、主题、更新、页面埋点
    │   ├── auth/                 # 登录后 / 用户信息加载后执行
    │   ├── component/            # useMapContext
    │   ├── hooks/                # 通用 Hooks
    │   ├── nvue/                 # useBindingx
    │   ├── shared/               # tryOnScopeDispose
    │   └── index.js              # 统一导出
    ├── config/
    │   ├── index.js              # 请求默认配置、环境 BaseURL 解析、OSS 上传默认参数
    │   └── pages.mjs             # pageMap + globalConfig（pages.json 的数据源）
    ├── contants/index.js         # 常量（isDev、APP_NAME、高德区域缓存 key 等）
    ├── mock/
    │   ├── api/                  # Mock 接口：user.js、common.js
    │   ├── index.js              # Mock 入口
    │   ├── mock.js               # better-mock 适配层
    │   └── setupMock.js
    ├── pages/
    │   ├── app-load/             # APP 启动加载页（仅 APP）
    │   ├── index/                # 首页（当前为占位内容 + 骨架屏）
    │   ├── login/                # 手机号 + 密码登录
    │   ├── tools/clipper/        # 图片裁剪（lime-clipper）
    │   └── user/                 # 个人中心 + 预留业务卡片组件
    ├── router/
    │   ├── index.js              # Router 实例 + 登录拦截器
    │   └── whiteList.js          # 路由白名单
    ├── static/iconfont/          # 本地图标字体
    ├── store/
    │   ├── modules/app.js        # 环境、主题、初始化页
    │   ├── modules/user.js       # 登录态、用户信息
    │   └── index.js
    ├── style/
    │   ├── index.js              # setTheme / getThemeVars
    │   ├── theme.scss            # 样式入口（被 uni.scss 引入）
    │   ├── theme-vue.scss
    │   ├── theme-nvue.scss
    │   └── theme-vars.js         # blue / green / yellow 三套 CSS 变量
    ├── uni_modules/              # uv-*、lime-*、z-paging、w-router
    ├── utils/
    │   ├── request/              # 请求初始化、拦截器、状态码
    │   ├── analytics/            # 埋点、日活上报、页面名称映射
    │   ├── Storage.js            # 本地存储封装（支持事件监听）
    │   ├── bus.js                # EventBus
    │   ├── filter.js             # 防抖过滤器
    │   ├── is.js                 # 环境 / nvue / TabBar 判断
    │   ├── map-tools.js          # 坐标系转换、距离计算
    │   ├── sys.js                # 胶囊按钮、窗口信息、plus 信息
    │   ├── uploadFile.js         # OSS 上传
    │   ├── utils.js              # 通用工具
    │   ├── UUID.js
    │   └── validate.js
    ├── App.vue                   # 全局 globalData、H5 初始化
    ├── androidPrivacy.json       # Android 隐私弹窗配置
    ├── main.js                   # createApp：uv-ui / Pinia / 请求 / Mock
    ├── manifest.json             # uni-app 应用配置（App / 小程序/H5）
    ├── pages.json                # 自动生成，勿手改
    ├── uni.scss                  # 全局 SCSS（引入主题样式）
    └── uv.config.js              # uv-ui 全局颜色与单位配置
```

## 3. 快速开始

```bash
# 安装依赖（项目 .npmrc 已指向 npmmirror）
npm install
# 或
pnpm install

# 启动微信小程序开发（package.json 中 start 的默认行为）
npm start
# 或直接指定平台
npm run dev:mp-weixin
```

运行前请按第 5 节完善 `.env`：仓库内的 `VITE_UPLOAD_URL`、`VITE_APP_DAU_REPORT_URL`、OSS 域名、项目编码等可能是占位值或空值，缺失时 OSS 上传、日活上报等功能不可用。

微信小程序构建产物位于 `dist/dev/mp-weixin`，需在微信开发者工具中导入该目录。

## 4. 开发与构建命令

### 4.1 常用命令

| 命令                                  | 说明               |
| ------------------------------------- | ------------------ |
| `npm install`                         | 安装依赖           |
| `npm start` / `npm run dev:mp-weixin` | 微信小程序开发     |
| `npm run dev:h5`                      | H5 开发            |
| `npm run build:h5`                    | H5 生产构建        |
| `npm run build:mp-weixin`             | 微信小程序生产构建 |
| `npm run format`                      | Prettier 格式化    |
| `npm run lint`                        | ESLint 检查        |
| `npm run lint:fix`                    | ESLint 自动修复    |
| `npm test`                            | Vitest 单次运行    |
| `npm run coverage`                    | 测试覆盖率         |

### 4.2 全平台命令

| 平台              | 开发命令                              | 构建命令                                |
| ----------------- | ------------------------------------- | --------------------------------------- |
| H5                | `npm run dev:h5`                      | `npm run build:h5`                      |
| H5 SSR            | `npm run dev:h5:ssr`                  | `npm run build:h5:ssr`                  |
| 微信小程序        | `npm run dev:mp-weixin`               | `npm run build:mp-weixin`               |
| 支付宝小程序      | `npm run dev:mp-alipay`               | `npm run build:mp-alipay`               |
| 百度小程序        | `npm run dev:mp-baidu`                | `npm run build:mp-baidu`                |
| 京东小程序        | `npm run dev:mp-jd`                   | `npm run build:mp-jd`                   |
| 快手小程序        | `npm run dev:mp-kuaishou`             | `npm run build:mp-kuaishou`             |
| 飞书小程序        | `npm run dev:mp-lark`                 | `npm run build:mp-lark`                 |
| QQ 小程序         | `npm run dev:mp-qq`                   | `npm run build:mp-qq`                   |
| 头条小程序        | `npm run dev:mp-toutiao`              | `npm run build:mp-toutiao`              |
| 鸿蒙元服务        | `npm run dev:mp-harmony`              | `npm run build:mp-harmony`              |
| 小红书小程序      | `npm run dev:mp-xhs`                  | `npm run build:mp-xhs`                  |
| 快应用（webview） | `npm run dev:quickapp-webview`        | `npm run build:quickapp-webview`        |
| 快应用（华为）    | `npm run dev:quickapp-webview-huawei` | `npm run build:quickapp-webview-huawei` |
| 快应用（联盟）    | `npm run dev:quickapp-webview-union`  | `npm run build:quickapp-webview-union`  |

产物目录：开发为 `dist/dev/<platform>`，生产为 `dist/build/<platform>`。

## 5. 环境变量与环境切换

### 5.1 环境变量文件

| 文件               | 说明                       | 生效时机          |
| ------------------ | -------------------------- | ----------------- |
| `.env`             | 通用变量与所有环境 BaseURL | 所有环境          |
| `.env.development` | `VITE_REQUEST_ENV='fat'`   | `npm run dev:*`   |
| `.env.production`  | `VITE_REQUEST_ENV='pro'`   | `npm run build:*` |

### 5.2 主要变量

| 变量名                                                 | 说明                                             |
| ------------------------------------------------------ | ------------------------------------------------ |
| `VITE_APP_NAME`                                        | 应用名称                                         |
| `VITE_APP_PROJECT_CODE`                                | 项目编码                                         |
| `VITE_APP_PROJECT_NAME`                                | 项目名称                                         |
| `VITE_APP_PROGRAM_UPDATE_ID`                           | APP 定向升级推送 ID                              |
| `VITE_REQUEST_FLAG`                                    | BaseURL 变量识别前缀，默认 `REQUEST_BASEURL`     |
| `VITE_REQUEST_BASEURL_DEV/SIM/SIT/PRE/UAT/PET/FAT/PRO` | 各环境接口地址                                   |
| `VITE_REQUEST_BASEURL_YAPI`                            | YApi Mock 服务地址                               |
| `VITE_REQUEST_BASEURL_MAP`                             | 高德地图服务地址                                 |
| `VITE_REQUEST_BASEURL_LOCAL`                           | 本地开发地址                                     |
| `VITE_REQUEST_ENV`                                     | 当前使用的环境（如 `fat` / `pro` / `yapi`）      |
| `VITE_ASSETS_OSS_BASEURL`                              | OSS 静态资源域名                                 |
| `VITE_UPLOAD_URL`                                      | OSS 文件上传地址                                 |
| `VITE_DEFAULT_YAPI_MOCK_ID`                            | 默认 YApi Mock 项目 ID                           |
| `VITE_APP_DAU_REPORT_URL`                              | 日活上报地址（留空则不上报）                     |
| `VITE_APP_IP_URL`                                      | 客户端 IP 获取地址（留空则不请求）               |
| `VITE_ANALYTICS_ENABLED`                               | 埋点上报开关，默认 `false`                       |
| `VITE_ANALYTICS_LOG_HOST_1/2/3`                        | 日志服务地址（全埋点 / 行为 / 数据）             |
| `VITE_ANALYTICS_LOG_PRO_1/2/3`                         | 日志项目名（生产）                               |
| `VITE_ANALYTICS_LOG_DEV_1/2/3`                         | 日志项目名（开发）                               |
| `VITE_APP_IPV4_LOCATION_PARSE_URL`                     | IPv4 归属地解析地址                              |
| `VITE_APP_IPV6_PARSE_URL`                              | IPv6 解析地址                                    |
| `VITE_AMAP_KEY`                                        | 高德地图 Key（H5/小程序地址解析）                |

> `src/api/common.js` 中的 `getStreetsByDistrict` 还使用 `VITE_QQ_MAP_KEY`，如接入腾讯地图需自行补充该变量。

### 5.3 切换机制

1. `.env` 中以 `VITE_REQUEST_BASEURL_<环境名>` 定义各环境地址。
2. `src/config/index.js` 的 `getEnvBaseUrls()` 按 `VITE_REQUEST_FLAG` 自动解析为 `urls.<环境名>`。
3. 请求的 `baseURL` 由 Pinia `useAppStore().devEnv` 决定。
4. 开发环境（H5）默认使用 Vite 代理；其他端直接使用环境地址。
5. H5 开发时可通过悬浮的 `DevEnv` 组件切换环境（dev / sim / pre / sit / fat / uat / pro / yapi），选择结果持久化在本地存储 `__CURRENT_DEV_ENV__`，切换后需重启页面生效。

新增环境：在 `.env` 添加 `VITE_REQUEST_BASEURL_STG = 'https://xxxstg.xxx.com/'`，然后在 `.env.development` 中将 `VITE_REQUEST_ENV` 改为 `stg`（或在 DevEnv 选项中补充）。

## 6. 架构说明

### 6.1 应用启动流程

```text
main.js / createApp
    ├─ app.use(uvUI)                 # uv-ui 全局配置
    ├─ app.use(createPinia())
    ├─ defineThemeConfig()           # uv.config.js 中的颜色 / 单位
    ├─ initRequest()                 # 初始化 uni.$uv.http
    ├─ useNetworkStatus()            # 网络断开提示
    └─ mock()                        # 仅开发环境且非 APP（#ifndef APP）
            │
App.vue
    ├─ globalData：userinfo / amapGeoDistricts / location / theme
    └─ H5：useInitApp()
            │
useInitApp（onLaunch / onShow）
    ├─ 拉取用户信息；失败跳登录页
    ├─ APP：onShow 上报日活、检查应用更新
    └─ APP 端初始化完成后进入 appInitedPageUrl（默认 /pages/index/index）
```

APP 端启动时先进入 `pages/app-load/index`（仅 APP 编译），该页同样调用 `useInitApp()` 展示加载状态。

### 6.2 路由与登录鉴权

```text
router.launch / tab / back（w-router）
        │
authIntercept（src/router/index.js）
        ├─ 命中白名单（字符串或正则）→ 放行
        └─ 未登录 → 跳转 /pages/login/index
```

- 路由实例：`src/router/index.js`，通过 `router.interceptor.use(authIntercept)` 注册拦截器。
- 白名单：`src/router/whiteList.js`，当前为 `/pages/error/*`（正则）和 `/pages/login/index`。
- 登录判断：`src/auth/user.js` 的 `isLogin()`，读取 Storage `Authorization`。
- 常用 API：`router.to()`、`router.redirect()`、`router.tab()`、`router.launch()`、`router.back({ delta, params })`。
- TabBar 页面判断：`src/utils/is.js` 的 `isTabBarPath()`，数据来自 `pages.mjs` 的 `globalConfig.tabBar.list`。

### 6.3 请求封装

```text
业务 API（src/api/*.js）
    │
uni.$uv.http（uv-ui 请求库）
    │
请求拦截器（src/utils/request/interceptor.js）
    ├─ 注入 _t 时间戳
    ├─ APP 端注入 app_version
    ├─ header.auth = Storage('Authorization')
    └─ 处理 baseKey / YApi Mock / 代理前缀
    │
响应拦截器
    ├─ success === '1' → 返回 data
    ├─ HTTP 401 / errorCode 100001 → 清除用户信息并跳登录
    ├─ raw_response → 返回原始响应（第三方接口）
    └─ 其他错误 → toast / reject
```

关键文件：

| 文件                               | 说明                                      |
| ---------------------------------- | ----------------------------------------- |
| `src/utils/request/index.js`       | `initRequest()`：设置 baseURL、挂载拦截器 |
| `src/utils/request/interceptor.js` | 请求 / 响应拦截、YApi、代理前缀、错误处理 |
| `src/utils/request/code.js`        | HTTP 200/401，业务码 `'1'` 表示成功       |
| `src/config/index.js`              | `requestConfig` 默认值、`urls` 环境地址   |

请求的 `custom` 选项：

| 选项                        | 说明                                                 |
| --------------------------- | ---------------------------------------------------- |
| `baseKey`                   | 显式指定 `urls` 中的环境（如 `map`）                 |
| `proxyPrefixKey`            | 开发环境需要代理的路径前缀（如 `/v3/geocode/regeo`） |
| `raw_response`              | 返回第三方原始响应，不按业务码处理                   |
| `useMessage`                | 是否自动 toast 错误消息                              |
| `YAPI_MOCK_ID` / `USE_YAPI` | 指定 YApi Mock ID 或强制走 YApi                      |

开发代理（`config/vite.dev.js`）：

| 前缀                  | 目标                                      |
| --------------------- | ----------------------------------------- |
| `/mock`               | `VITE_REQUEST_BASEURL_YAPI`               |
| `/api`                | `VITE_REQUEST_BASEURL_<VITE_REQUEST_ENV>` |
| `/v3/geocode/regeo`   | `VITE_REQUEST_BASEURL_MAP`                |
| `/v3/config/district` | `VITE_REQUEST_BASEURL_MAP`                |

H5 开发时 `baseURL` 为空，请求走 Vite 代理；H5 生产及其他端直接使用环境地址。

### 6.4 pages.json 自动生成

```text
src/config/pages.mjs（pageMap + globalConfig）
        │
src/uni_modules/w-router/vite-pages-generator-plugin
        │
src/pages.json（自动生成，勿手改）
```

- 插件在 `config/vite.base.js` 中注册，`mapPath: 'src/config/pages.mjs'`。
- 页面项支持 `condition`（如 `'APP'`），生成时写入 `// #ifdef APP` 条件编译注释。
- `globalConfig` 会原样写入 `pages.json` 顶层（easycom、globalStyle、tabBar、condition）。
- 使用 MD5 缓存配置内容，无变化时不重复写入。
- 新增页面：创建 `.vue` → 在 `pageMap` 中登记 → 如需 TabBar 再更新 `globalConfig.tabBar.list`。
- 当前 TabBar 为自定义（`custom: true`、`height: 0`），页面内使用 `src/components/Tabbar` 渲染，仅 `pages/index/index` 与 `pages/user/index` 两个入口。

### 6.5 状态管理

| Store          | 文件                        | 内容                                                                                                                  |
| -------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `useAppStore`  | `src/store/modules/app.js`  | `devEnv`（持久化）、`appTheme`（当前固定 `green`）、`isDev`、`appInitedPageUrl`；`setDevEnv()` 切换环境并重启到登录页 |
| `useUserStore` | `src/store/modules/user.js` | `userData`、`token`、`isLogin`；`login()` / `loginOut()` / `getUserInfo()` / `clearUserInfo()`                        |

### 6.6 主题系统

- `src/style/theme-vars.js` 定义 `blue` / `green` / `yellow` 三套 CSS 变量。
- 当前版本主题固定为 **green**（主色 `#27C1A5`）：`useTheme()` 的 `themeName` 与 `appStore.appTheme` 均返回 `green`。
- `src/style/index.js` 的 `setTheme()` 在 H5 通过 `document.documentElement.style.setProperty`，在 APP 通过各 webview 的 `evalJS` 写入 CSS 变量。
- `src/uv.config.js` 初始化 uv-ui 的基础颜色与单位（`px`）；品牌色实际由主题变量 `--uv-App-theme` 等控制。
- `src/uni.scss` 引入 `src/style/theme.scss`，后者按平台引入 `theme-vue.scss` / `theme-nvue.scss`。
- 业务中通过 CSS 变量使用主题色，例如 `color: var(--uv-App-theme)`、`var(--uv-primary)`。

如需恢复多主题切换，需要同时放开 `useTheme` 的 `themeName` 和 `useAppStore.appTheme`，并补充主题选择入口。

### 6.7 Mock

- 仅在**开发环境且非 APP 端**启用：`main.js` 中 `// #ifndef APP` 包裹 `mock()`。
- 入口：`src/mock/index.js`，注册 `user`、`common` 两个模块。
- 适配层：`src/mock/mock.js`（兼容 H5 与小程序），初始化见 `src/mock/setupMock.js`。
- 默认延迟：`100-3000ms`。
- Mock 登录账号：手机号 `18300000000`，密码 `111111`（返回 `testtoken`）。

### 6.8 埋点与日活

> 埋点与日活上报默认关闭，不会请求任何第三方接口。所有地址集中在 `.env`：需要接入时设置 `VITE_ANALYTICS_ENABLED = true`，并按需调整 `VITE_ANALYTICS_LOG_HOST_1/2/3` 与 `VITE_ANALYTICS_LOG_PRO/DEV_1/2/3`（当前保留的是模板原有配置）；日活上报还需配置 `VITE_APP_DAU_REPORT_URL` 等地址。

| 模块     | 文件                                      | 说明                                             |
| -------- | ----------------------------------------- | ------------------------------------------------ |
| 埋点     | `src/utils/analytics/AnalyticsTracker.js` | 阿里云日志服务上报（页面访问、点击等）           |
| 日活     | `src/utils/analytics/Dau.js`              | 每天最多上报一次；APP 端在 `onShow` 触发         |
| 页面访问 | `src/composables/app/usePageTrack.js`     | `onShow` 时上报 PV 与来源页                      |
| 页面名称 | `src/utils/analytics/pageName.js`         | 从 `globalConfig.tabBar.list` 取 `name` / `code` |
| 常量     | `src/utils/analytics/constant.js`         | 日志配置、埋点类型、操作类型                     |

## 7. 自定义 Hooks

统一从 `@/composables` 导入：

```js
import { useRequest, useRouter, useToggle } from '@/composables'
```

### 7.1 通用 Hooks（`src/composables/hooks`）

| Hook                 | 说明                                              |
| -------------------- | ------------------------------------------------- |
| `refDebounced`       | 防抖响应式 ref                                    |
| `useCountdown`       | 倒计时（start/pause/resume/reset）                |
| `useDebounceFn`      | 函数防抖，返回 `[debouncedFn, cancel]`            |
| `useDefineInvoke`    | 条件满足后再执行（常用于等待组件实例 / 用户信息） |
| `useDelayRef`        | 延迟赋值 ref                                      |
| `useDynamicSlotKeys` | 动态插槽信息                                      |
| `useGeolocation`     | 定位（支持监听、权限弹窗）                        |
| `useInterval`        | 响应式计数器                                      |
| `useIntervalFn`      | `setInterval` 包装（pause/resume）                |
| `useInvokeLoading`   | 为异步调用附加 loading                            |
| `useMergeModelValue` | 合并 `modelValue`，兼容受控/非受控                |
| `useMounted`         | 组件挂载状态                                      |
| `useMountedInvoke`   | 挂载后执行回调                                    |
| `useNetworkStatus`   | 网络状态监听与断网提示                            |
| `useNodeBounding`    | 节点尺寸查询与监听                                |
| `useNow`             | 实时时间                                          |
| `usePageStore`       | 页面级数据仓库                                    |
| `useRafFn`           | requestAnimationFrame 循环                        |
| `useRequest`         | 请求封装，支持分页、手动触发、loading             |
| `useRouter`          | 路由实例、当前页、参数、已加载页面                |
| `useScreenInfo`      | 屏幕尺寸、安全区、导航栏 / TabBar 高度            |
| `useStorage`         | 响应式本地存储                                    |
| `useSupported`       | 能力检测                                          |
| `useToggle`          | 布尔值切换（可自定义真假值）                      |

### 7.2 应用级 Hooks（`src/composables/app`）

| Hook               | 说明                                           |
| ------------------ | ---------------------------------------------- |
| `useInitApp`       | 应用初始化：用户信息、跳转、更新检查、APP 日活 |
| `useTheme`         | 主题变量（`themeCSSVar`）与主题设置            |
| `useProgramUpdate` | APP 版本更新检测、下载安装、忽略版本           |
| `usePageTrack`     | 页面访问埋点                                   |

### 7.3 认证级 Hooks（`src/composables/auth`）

| Hook                  | 说明                               |
| --------------------- | ---------------------------------- |
| `useAuthInvoke`       | 需登录才执行；未登录时提示并跳登录 |
| `useUserLoadedInvoke` | 用户信息加载完成后执行             |

### 7.4 其他

| Hook                | 说明                   |
| ------------------- | ---------------------- |
| `useMapContext`     | 地图组件上下文         |
| `useBindingx`       | NVue BindingX 动画     |
| `tryOnScopeDispose` | 组件销毁时安全执行清理 |

> `useScrollPaging` 与 `usePageContext` 位于组件目录：
> `src/components/ScrollPaging/useScrollPaging.js`、`src/components/PageContainer/usePageContext.js`。

## 8. 业务组件

组件放在 `src/components/`，通过 easycom 自动注册，也可手动 `import`。

| 组件             | 说明                                                                                |
| ---------------- | ----------------------------------------------------------------------------------- |
| `PageContainer`  | 页面容器（核心）：自定义导航栏、骨架屏、Footer、弹窗、页面追踪、安全区              |
| `ScrollPaging`   | 滚动分页：基于 z-paging，下拉刷新 + 触底加载 + 空状态，配合 `useScrollPaging`       |
| `Tabbar`         | 自定义底部 TabBar（首页 / 我的），基于 `uv-tabbar`                                  |
| `NavBar`         | 自定义导航栏，处理状态栏与胶囊按钮避让                                              |
| `SelectPicker`   | 基于 `uv-picker` 的树形选择器，支持 `options` / `keyName` / `keyValue` / `loadData` |
| `DatetimePicker` | 日期时间选择（基于 `uv-datetime-picker`）                                           |
| `AddressSelect`  | 省市区地址选择                                                                      |
| `Upload`         | 图片 / 文件上传，内部走 OSS（`utils/uploadFile`）                                   |
| `Charts`         | ECharts 封装（`lime-echart`），支持 `options` 与自定义 `init`                       |
| `MarkMap`        | 地图标记                                                                            |
| `Waterfall`      | 瀑布流                                                                              |
| `WithPopup`      | 通用弹窗容器（Header / Footer / 加载态）                                            |
| `TagInput`       | 标签输入                                                                            |
| `Badge`          | 徽标                                                                                |
| `Card`           | 通用卡片容器                                                                        |
| `Empty`          | 空状态                                                                              |
| `NIcon`          | 图标组件                                                                            |
| `DevEnv`         | 开发环境切换悬浮按钮（`LFabBtn` + `SelectPicker`），记录按钮位置                    |

### PageContainer 常用属性

| 属性                                           | 说明                                 |
| ---------------------------------------------- | ------------------------------------ |
| `navBarProps`                                  | 导航栏配置（标题、背景、返回按钮等） |
| `showNavBar`                                   | 是否显示导航栏                       |
| `footer`                                       | 是否显示 Footer 插槽                 |
| `fixedContentHeight`                           | 内容区固定为可视高度                 |
| `useSkeletons` / `skeletonsProps`              | 骨架屏开关与配置                     |
| `showSeletonsRenderContent`                    | 骨架屏显示时是否渲染内容             |
| `contentStyle` / `customStyle` / `footerStyle` | 内容区 / 容器 / Footer 样式          |
| `safeAreaInsetBottom`                          | 底部安全区                           |

`defineExpose`：`modal`、`footerNodeRect`、`contentNodeRect`、`updatePageLayoutResize`。  
骨架屏通过 `usePageContext()` 的 `skeletons.show(config)` / `skeletons.hide()` 控制。

## 9. 工具函数

| 模块     | 文件                      | 说明                                                                                    |
| -------- | ------------------------- | --------------------------------------------------------------------------------------- |
| 请求     | `src/utils/request/`      | uv-ui http 封装、拦截器、状态码                                                         |
| 本地存储 | `src/utils/Storage.js`    | `UniStorage` 类，支持事件监听与异步 Promise 化                                          |
| 事件总线 | `src/utils/bus.js`        | `EventBus`：`$on` / `$emit` / `$off` / `$once` / `$has` / `$clear`                      |
| 环境判断 | `src/utils/is.js`         | `isDevelopment` / `isUndef` / `isTransparent` / `isTabBarPath` / `isPromise` / `isNvue` |
| 地图     | `src/utils/map-tools.js`  | WGS84 / GCJ02 / BD09 转换、距离计算（decimal.js）                                       |
| 系统信息 | `src/utils/sys.js`        | 胶囊按钮、窗口信息、`plus.runtime.getProperty`                                          |
| 文件上传 | `src/utils/uploadFile.js` | OSS 签名 → 上传 → 返回访问 URL                                                          |
| 通用工具 | `src/utils/utils.js`      | 手机号加密、安全 JSON 解析、树操作、Base64、UUID、OSS 路径补全、节点查询等              |
| UUID     | `src/utils/UUID.js`       | v4 / 批量 / 随机字符串 / 时间戳                                                         |
| 校验     | `src/utils/validate.js`   | 手机号、邮箱、URL、IP、身份证、整数、中文等                                             |
| 防抖     | `src/utils/filter.js`     | `createFilterWrapper` / `debounceFilter`                                                |
| 动画     | `src/utils/Bindingx.js`   | BindingX 手势 / 定时 / 滚动动画                                                         |
| 埋点     | `src/utils/analytics/`    | 埋点上报、日活、页面名称映射                                                            |

## 10. 页面与业务模块

| 页面       | 路径                                | 说明                                                                    |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------- |
| APP 加载页 | `src/pages/app-load/index.vue`      | 仅 APP，展示加载状态并初始化                                            |
| 首页       | `src/pages/index/index.vue`         | `PageContainer` + `ScrollPaging` + `Tabbar` + 骨架屏，当前为占位内容    |
| 登录页     | `src/pages/login/index.vue`         | 手机号 + 密码；提交 `mobile` / `password` / `identityType` / `terminal` |
| 个人中心   | `src/pages/user/index.vue`          | `PageContainer` + `ScrollPaging` + `Tabbar`，当前为占位内容             |
| 图片裁剪   | `src/pages/tools/clipper/index.vue` | `lime-clipper`，结果通过 `router.back({ params })` 回传                 |

`src/pages/user/components/` 下另有预留的业务卡片组件：

- `ClueCard`（快捷入口卡片）
- `InviteCode`（邀请码）
- `NumStaticsCard`（数量统计）
- `TargetStatsCard`（目标达成）
- `TrendCard`（周期趋势）

这些组件当前尚未被页面引用，作为后续业务开发的基础。

## 11. 常见开发场景

### 11.1 新增页面

1. 在 `src/pages/` 下创建页面，例如 `src/pages/order/index.vue`。
1. 在 `src/config/pages.mjs` 的 `pageMap` 中登记：

```js
export const pageMap = [
	// ...
	{
		path: 'pages/order/index',
		style: {
			navigationBarTitleText: '订单详情',
			navigationStyle: 'custom'
		}
	}
]
```

1. 如需仅在指定平台打包，添加 `condition`：

```js
{
  path: 'pages/order/index',
  style: { navigationBarTitleText: '订单详情', navigationStyle: 'custom' },
  condition: 'APP'
}
```

1. 页面为 TabBar 页时，同步更新 `globalConfig.tabBar.list` 与 `src/components/Tabbar/index.vue` 的 `tabbarPages`。

### 11.2 新增 API

```js
// src/api/order.js
export const fetchOrderList = (params) => uni.$uv.http.post('/api/order/list', params)

// 第三方接口：返回原始响应
export const fetchMapDetail = (params) =>
	uni.$uv.http.get('/v3/geocode/regeo', {
		params,
		custom: { raw_response: true, baseKey: 'map', proxyPrefixKey: '/v3/geocode/regeo' }
	})
```

页面中使用：

```js
import { useRequest } from '@/composables'
import { fetchOrderList } from '@/api/order'

const { data, loading, run, refresh } = useRequest(fetchOrderList, {
	enablePaging: true,
	manual: true
})
```

### 11.3 新增 Pinia Store

```js
// src/store/modules/order.js
import { defineStore } from 'pinia'

export const useOrderStore = defineStore('order', {
	state: () => ({ currentOrder: null }),
	actions: {
		setCurrentOrder(order) {
			this.currentOrder = order
		}
	}
})
```

在 `src/store/index.js` 中追加：

```js
export * from './modules/order.js'
```

### 11.4 新增业务组件

1. 在 `src/components/` 下创建目录与组件（可包含 `props.js`、`context.js` 等）。
2. 组件内部可复用 `useMergeModelValue`、`useDefineInvoke`、`WithPopup` 等基础能力。
3. easycom 自动注册，直接在模板中使用；也可手动导入。

### 11.5 新增 Mock 接口

```js
// src/mock/api/order.js
import Mock from '../mock'
import setupMock from '../setupMock'

export default function orderMock() {
	setupMock({
		setup: () => {
			Mock.mock(new RegExp('/api/order/list'), {
				success: '1',
				errorCode: '',
				data: { list: [], totalRecords: 0 }
			})
		}
	})
}
```

在 `src/mock/index.js` 中导入并调用 `orderMock()`。

### 11.6 配置路由白名单

```js
// src/router/whiteList.js
export default [/\/pages\/error\/.+/gi, '/pages/login/index', '/pages/order/preview']
```

### 11.7 切换 / 扩展主题

当前主题固定为 `green`。如需新增主题色：

1. 在 `src/style/theme-vars.js` 中添加主题变量集合。
2. 修改 `useTheme()` 的 `themeName` 来源与 `useAppStore.appTheme`。
3. 通过 `--uv-App-theme`、`--uv-primary` 等变量在样式中使用。

## 12. 常见问题（FAQ）

### Q: `pages.json` 被自动覆盖？

`pages.json` 由 `src/uni_modules/w-router/vite-pages-generator-plugin` 根据 `src/config/pages.mjs` 生成，**不要手动修改**。调整页面请改 `pages.mjs`。

### Q: 如何切换接口环境？

- 修改 `.env.development` / `.env.production` 中的 `VITE_REQUEST_ENV`。
- H5 开发时可点击左下/右侧悬浮的 `DevEnv` 按钮切换，结果写入 `__CURRENT_DEV_ENV__`，切换后重启生效。

### Q: 请求 404 / 跨域？

- H5 开发环境走 Vite 代理：业务接口前缀为 `/api`（目标为当前环境地址），Mock 为 `/mock`，高德为 `/v3/*`。
- 如果新接口前缀不在代理表中，需在 `config/vite.dev.js` 的 `getProxy()` 中补充。
- 生产环境不使用代理，直接请求 `.env` 中配置的 BaseURL。

### Q: 如何关闭 / 开启 Mock？

- Mock 仅在 `isDevelopment()` 且非 APP 端生效。
- 关闭：注释 `src/main.js` 中的 `mock()` 调用，或删除 `src/mock/index.js` 中的模块注册。
- 登录 Mock 账号：`18300000000` / `111111`。

### Q: 微信小程序如何调试？

1. 运行 `npm run dev:mp-weixin`。
2. 微信开发者工具导入 `dist/dev/mp-weixin`。
3. 小程序 AppID 配置在 `src/manifest.json` 的 `mp-weixin.appid`。

### Q: 如何新增 uv-ui 组件？

1. 从 [uv-ui 官网](https://www.uvui.cn/) 下载组件。
2. 放入 `src/uni_modules/`。
3. 组件自动注册，直接使用 `uv-xxx`。

### Q: UnoCSS 在小程序端不生效？

项目已使用 `@uni-helper/unocss-preset-uni`，并在 `config/vite.base.js` 中以 `mode: 'per-module'` 启用。样式类应写在模板中（`content` 只扫描 `.vue` / `.uvue`），避免动态拼接无法被扫描的类名。

### Q: ESLint 报错导致启动/构建失败？

`vite-plugin-eslint` 已接入 `vite.base.js`，会检查 `src/**/*.{js,vue,jsx}`。修复问题或先运行 `npm run lint:fix`。`src/uni_modules` 已被 ESLint 忽略。

### Q: 单元测试如何编写？

测试文件放在 `__test__/`，使用 Vitest + jsdom，`@` 已指向 `src`，`testSetup.js` 已引入 `@testing-library/jest-dom`：

```bash
npm test
npm run coverage
```

### Q: Node 版本要求？

Node.js >= 18。项目 `engines` 还声明了 `pnpm >= 9`；使用 npm 也可运行，但请确保 lockfile 与包管理器一致。

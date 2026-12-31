# MSK&Geeto Auto Lighting 网站部署指南

这是一个中英文双语的汽车灯产品展示网站初始项目，包含产品分类、WhatsApp/Email 询盘入口，以及 Pages CMS 产品管理后台配置。

## 已填入的企业资料
- 品牌：MSK&Geeto Auto Lighting
- 域名：www.mskgeeto.com（尚未连接）
- WhatsApp：+86 18566201434
- Email：susie@mskgeeto.com
- 语言：英文 / 中文

## 重要说明
目前这是网站源文件和 CMS 配置包，**尚未部署到互联网，也尚未连接你的阿里云域名**。完成以下步骤后才会正式上线。

## 第一步：注册 GitHub
1. 打开 https://github.com/
2. 点击 Sign up，使用你自己的邮箱注册。
3. 验证邮箱并完成注册。
4. 登录后点击右上角头像，记下你的 GitHub 用户名。

## 第二步：创建网站仓库并上传文件
1. GitHub 登录后打开 https://github.com/new
2. Repository name 填：`mskgeeto-website`
3. 选择 Public（公开仓库，方便网站前台读取产品目录；不要在仓库中放置密码、客户资料或机密文件）。
4. 点击 Create repository。
5. 在新仓库页面选择 Add file → Upload files。
6. 解压本压缩包，把里面所有文件和文件夹上传到仓库根目录（不要把外层 mskgeeto-website 文件夹再套一层）。
7. 点击 Commit changes。

## 第三步：填写 GitHub 用户名
打开 `assets/config.js`，把：
`YOUR_GITHUB_USERNAME`
替换成你的真实 GitHub 用户名。仓库名保持 `mskgeeto-website`，分支保持 `main`。
保存并提交更改。

## 第四步：启用产品管理后台
1. 打开 https://app.pagescms.org/
2. 选择使用 GitHub 登录。
3. 按页面提示安装 Pages CMS GitHub App，并授权访问 `mskgeeto-website` 仓库。
4. 在 Pages CMS 中打开该仓库。
5. 它会读取仓库根目录的 `.pages.yml`，左侧出现 Products / 产品管理。
6. 你可以添加产品、上传图片、编辑中英文名称和介绍、设置分类、发布/下架。
7. 产品图片会保存到 `assets/uploads`；产品资料保存到 `content/products`。
8. 每次保存会提交到 GitHub。网站托管端收到提交后自动重新发布。

注意：Pages CMS 免费托管编辑器不等于网站后台程序部署在你自己的域名上。此项目的 `/admin/` 页面是后台入口说明页，实际内容管理登录在 Pages CMS 官方站点。你可以把它收藏起来。

## 第五步：部署到 Cloudflare Pages
1. 注册/登录 https://dash.cloudflare.com/
2. 进入 Workers & Pages → Create application → Pages → Connect to Git。
3. 连接 GitHub，选择 `mskgeeto-website`。
4. Framework preset 选择 None。
5. Build command 可留空或填 `exit 0`；Build output directory 填 `/`（如果界面不接受 `/`，按 Cloudflare 当前静态 HTML 部署指引选择仓库根目录）。
6. 点击 Save and Deploy。
7. 部署成功后，Cloudflare 会提供一个 `*.pages.dev` 测试网址。

## 第六步：连接阿里云购买的域名
建议先连接 `www.mskgeeto.com`：
1. Cloudflare Pages 项目 → Custom domains → Set up a custom domain。
2. 输入 `www.mskgeeto.com`，按 Cloudflare 提示添加/验证 DNS。
3. 在阿里云 DNS 控制台按 Cloudflare 给出的准确记录添加 CNAME。
4. 如要让裸域 `mskgeeto.com` 也能访问，再按 Cloudflare 提示添加根域名。
5. **不要删除现有邮箱 MX、SPF、DKIM、DMARC 记录**，否则可能影响 `susie@mskgeeto.com` 收发邮件。
6. 等待 HTTPS 证书生效后测试网站。

## 日常如何添加产品
1. 打开 `https://app.pagescms.org/` 登录。
2. 选择 mskgeeto-website 项目 → Products / 产品管理。
3. 新建产品，填写英文名、中文名、分类、型号、图片、双语介绍、参数。
4. 将 Publish on website 设为 true。
5. 保存后等待 Cloudflare 自动部署完成，刷新网站即可看到新产品。

## 当前产品分类
- LED Headlights
- HID Xenon
- Projector Lens
- Angel Eyes
- Ambient Lighting

## 联系方式修改
如需更改 WhatsApp 或邮箱，请修改 `assets/config.js` 及 `index.html` 中相应联系方式后提交。

## 安全与运营提醒
- GitHub 仓库建议只放公开网站代码、产品图片和公开产品资料。
- 不要把 GitHub 密码、访问令牌、客户名单或报价单上传到仓库。
- WhatsApp 链接已配置为 `+86 18566201434`，邮箱已配置为 `susie@mskgeeto.com`。
- 这是产品展示站，不包含在线支付、购物车或订单系统。

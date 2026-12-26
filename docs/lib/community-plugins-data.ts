export interface CommunityPlugin {
	name: string;
	url: string;
	description: string;
	author: {
		name: string;
		github: string;
		avatar: string;
	};
}

export const communityPlugins: CommunityPlugin[] = [
	{
		name: "@dymo-api/better-auth",
		url: "https://github.com/TPEOficial/dymo-api-better-auth",
		description:
			"Sign Up Protection and validation of disposable emails (the world's largest database with nearly 14 million entries).",
		author: {
			name: "TPEOficial",
			github: "TPEOficial",
			avatar: "https://github.com/TPEOficial.png",
		},
	},
	{
		name: "better-auth-harmony",
		url: "https://github.com/gekorm/better-auth-harmony/",
		description:
			"Email & phone normalization and additional validation, blocking over 55,000 temporary email domains.",
		author: {
			name: "GeKorm",
			github: "GeKorm",
			avatar: "https://github.com/GeKorm.png",
		},
	},
	{
		name: "validation-better-auth",
		url: "https://github.com/Daanish2003/validation-better-auth",
		description:
			"Validate API request using any validation library (e.g., Zod, Yup)",
		author: {
			name: "Daanish2003",
			github: "Daanish2003",
			avatar: "https://github.com/Daanish2003.png",
		},
	},
	{
		name: "better-auth-localization",
		url: "https://github.com/marcellosso/better-auth-localization",
		description:
			"Localize and customize better-auth messages with easy translation and message override support.",
		author: {
			name: "marcellosso",
			github: "marcellosso",
			avatar: "https://github.com/marcellosso.png",
		},
	},
	{
		name: "@evensurface/better-auth-referral",
		url: "https://github.com/evensurface/better-auth-referral",
		description: "为您的应用添加用户推荐功能的 Better Auth 插件。",
		author: {
			name: "Shivam Gupta",
			github: "shivamrun",
			avatar: "https://github.com/shivamrun.png",
		},
	},
	{
		name: "@evensurface/better-auth-context-dev",
		url: "https://github.com/evensurface/better-auth-context-dev",
		description:
			"适用于 Better Auth 的 Context.dev OAuth 插件，支持登录、账户关联，以及使用用户授权的工作区额度进行网页搜索、抓取和使用其他 Context.dev 功能。",
		author: {
			name: "Shivam Gupta",
			github: "shivamrun",
			avatar: "https://github.com/shivamrun.png",
		},
	},
	{
		name: "better-auth-attio-plugin",
		url: "https://github.com/tobimori/better-auth-attio-plugin",
		description: "Sync your products Better Auth users & workspaces with Attio",
		author: {
			name: "tobimori",
			github: "tobimori",
			avatar: "https://github.com/tobimori.png",
		},
	},
	{
		name: "better-auth-cloudflare",
		url: "https://github.com/zpg6/better-auth-cloudflare",
		description:
			"Seamlessly integrate with Cloudflare Workers, D1, Hyperdrive, KV, R2, and geolocation services. Includes CLI for project generation, automated resource provisioning on Cloudflare, and database migrations. Supports Next.js, Hono, and more!",
		author: {
			name: "zpg6",
			github: "zpg6",
			avatar: "https://github.com/zpg6.png",
		},
	},
	{
		name: "expo-better-auth-passkey",
		url: "https://github.com/kevcube/expo-better-auth-passkey",
		description:
			"Better-auth client plugin for using passkeys on mobile platforms in expo apps. Supports iOS, macOS, Android (and web!) by wrapping the existing better-auth passkey client plugin.",
		author: {
			name: "kevcube",
			github: "kevcube",
			avatar: "https://github.com/kevcube.png",
		},
	},
	{
		name: "better-auth-credentials-plugin",
		url: "https://github.com/erickweil/better-auth-credentials-plugin",
		description: "LDAP authentication plugin for Better Auth.",
		author: {
			name: "erickweil",
			github: "erickweil",
			avatar: "https://github.com/erickweil.png",
		},
	},
	{
		name: "better-auth-opaque",
		url: "https://github.com/TheUntraceable/better-auth-opaque",
		description:
			"Provides database-breach resistant authentication using the zero-knowledge OPAQUE protocol.",
		author: {
			name: "TheUntraceable",
			github: "TheUntraceable",
			avatar: "https://github.com/theuntraceable.png",
		},
	},
	{
		name: "better-auth-firebase-auth",
		url: "https://github.com/yultyyev/better-auth-firebase-auth",
		description:
			"Firebase Authentication plugin for Better Auth with built-in email service, Google Sign-In, and password reset functionality.",
		author: {
			name: "yultyyev",
			github: "yultyyev",
			avatar: "https://github.com/yultyyev.png",
		},
	},
	{
		name: "better-auth-university",
		url: "https://github.com/LuyxLLC/better-auth-university",
		description:
			"University plugin for allowing only specific email domains to be passed through. Includes a University model with name and domain.",
		author: {
			name: "Fyrlex",
			github: "Fyrlex",
			avatar: "https://github.com/Fyrlex.png",
		},
	},
	{
		name: "better-auth-paystack",
		url: "https://github.com/alexasomba/better-auth-paystack",
		description:
			"Production-ready Paystack billing plugin for Better Auth with native and locally managed subscriptions, one-time payments, organization billing, trials, secure webhooks, automated limits, and more.",
		author: {
			name: "alexasomba",
			github: "alexasomba",
			avatar: "https://github.com/alexasomba.png",
		},
	},
	{
		name: "better-auth-bachs",
		url: "https://github.com/grtsnx/better-auth-bachs",
		description:
			"Better Auth 的 Bachs 计费插件，通过官方 @bachs/sdk 提供托管结账、订阅、组织计费、支付、客户门户和安全的 Webhook。",
		author: {
			name: "Greatness Abolade",
			github: "grtsnx",
			avatar: "https://github.com/grtsnx.png",
		},
	},
	{
		name: "better-auth-flutterwave",
		url: "https://github.com/alexasomba/better-auth-flutterwave",
		description:
			"Flutterwave plugin for Better Auth — integrates Flutterwave payments, subscriptions, organization billing, marketplace split payments, webhooks, refunds, reconciliation, and more.",
		author: {
			name: "alexasomba",
			github: "alexasomba",
			avatar: "https://github.com/alexasomba.png",
		},
	},
	{
		name: "better-auth-solana-payments",
		url: "https://github.com/alexasomba/better-auth-solana-payments",
		description:
			"One-time Solana payment integration for Better Auth with Solana Pay checkout, server-side transfer verification, payment tracking, organization payments, and more.",
		author: {
			name: "alexasomba",
			github: "alexasomba",
			avatar: "https://github.com/alexasomba.png",
		},
	},
	{
		name: "better-auth-lark",
		url: "https://github.com/uselark/better-auth-lark",
		description:
			"Lark billing plugin that automatically creates customers and subscribes them to free plans on signup.",
		author: {
			name: "Vijit",
			github: "vijit-lark",
			avatar: "https://github.com/vijit-lark.png",
		},
	},
	{
		name: "stargate-better-auth",
		url: "https://github.com/neiii/stargate-better-auth",
		description:
			"Gate access to resources based on whether the user has starred a repository",
		author: {
			name: "neiii",
			github: "neiii",
			avatar: "https://github.com/neiii.png",
		},
	},
	{
		name: "@sequenzy/better-auth",
		url: "https://github.com/Sequenzy/sequenzy-better-auth",
		description:
			"Automatically add users to Sequenzy mailing lists on signup for seamless email marketing integration.",
		author: {
			name: "Sequenzy",
			github: "sequenzy",
			avatar: "https://sequenzy.com/logo.png",
		},
	},
	{
		name: "better-auth-nostr",
		url: "https://github.com/leon-wbr/better-auth-nostr",
		description: "Nostr authentication plugin for Better Auth (NIP-98).",
		author: {
			name: "leon-wbr",
			github: "leon-wbr",
			avatar: "https://github.com/leon-wbr.png",
		},
	},
	{
		name: "@ramiras123/better-auth-strapi",
		url: "https://github.com/Ramiras123/better-auth-strapi",
		description: "Plugin for authorization via strapi",
		author: {
			name: "Ramiras123",
			github: "ramiras123",
			avatar: "https://github.com/ramiras123.png",
		},
	},
	{
		name: "better-auth-razorpay",
		url: "https://github.com/iamjasonkendrick/better-auth-razorpay",
		description:
			"Razorpay payment plugin for Better Auth — integrates Razorpay payments, webhooks, and subscription flows.",
		author: {
			name: "iamjasonkendrick",
			github: "iamjasonkendrick",
			avatar: "https://github.com/iamjasonkendrick.png",
		},
	},
	{
		name: "better-auth-payu",
		url: "https://github.com/iamjasonkendrick/better-auth-payu",
		description:
			"PayU payment plugin for Better Auth — integrates PayU payments, webhooks, and subscription flows.",
		author: {
			name: "iamjasonkendrick",
			github: "iamjasonkendrick",
			avatar: "https://github.com/iamjasonkendrick.png",
		},
	},
	{
		name: "@agentaos/better-auth",
		url: "https://github.com/AgentaOS/agentaos/tree/main/packages/better-auth",
		description:
			"为 AgentaOS 接入 Better Auth 的 merchant-of-record 结账、订阅和已验证 webhook。",
		author: {
			name: "AgentaOS",
			github: "AgentaOS",
			avatar: "https://github.com/AgentaOS.png",
		},
	},
	{
		name: "better-invite",
		url: "https://github.com/better-invite/better-invite",
		description:
			"Easily create and manage user invitations, allowing you to invite users with customizable settings and track usage.",
		author: {
			name: "Sandy",
			github: "0-Sandy",
			avatar: "https://github.com/0-Sandy.png",
		},
	},
	{
		name: "better-auth-usos",
		url: "https://github.com/qamarq/better-auth-usos",
		description:
			"USOS plugin for Better Auth - allows students to authenticate using their university credentials via the USOS API. Using oauth 1a.",
		author: {
			name: "qamarq",
			github: "qamarq",
			avatar: "https://github.com/qamarq.png",
		},
	},
	{
		name: "better-auth-devtools",
		url: "https://github.com/C-W-D-Harshit/better-auth-devtools",
		description:
			"A devtools panel for Better Auth that lets you create managed test users from templates, switch between sessions instantly, inspect live session data, and edit fields like roles on the fly. All from a floating React UI that only runs in development.",
		author: {
			name: "C-W-D-Harshit",
			github: "C-W-D-Harshit",
			avatar: "https://github.com/C-W-D-Harshit.png",
		},
	},
	{
		name: "better-auth-audit-logs",
		url: "https://github.com/ejirocodes/better-auth-audit-logs",
		description:
			"Audit log plugin for Better Auth. Auto-captures auth events with severity inference, PII redaction, custom storage backends, and retention policies.",
		author: {
			name: "ejirocodes",
			github: "ejirocodes",
			avatar: "https://github.com/ejirocodes.png",
		},
	},
	{
		name: "better-near-auth",
		url: "https://github.com/elliotBraem/better-near-auth",
		description:
			"Sign in with NEAR plugin with built-in gasless relay for on-chain delegate actions.",
		author: {
			name: "efiz.near",
			github: "elliotBraem",
			avatar: "https://github.com/elliotBraem.png",
		},
	},
	{
		name: "ton-better-auth",
		url: "https://github.com/mhbdev/ton-better-auth",
		description: "Sign in with Ton Connect",
		author: {
			name: "mhbdev",
			github: "mhbdev",
			avatar: "https://github.com/mhbdev.png",
		},
	},
	{
		name: "@dbsc-toolkit/better-auth",
		url: "https://github.com/SulimanAbdulrazzaq/dbsc-toolkit",
		description:
			"Device Bound Session Credentials (DBSC) — binds sessions to a device-resident key so a stolen cookie can't be replayed from another machine. Native binding via TPM or Secure Enclave on Chromium 145+, with a Web Crypto polyfill for Firefox, Safari, and older Chromium.",
		author: {
			name: "SulimanAbdulrazzaq",
			github: "SulimanAbdulrazzaq",
			avatar: "https://github.com/SulimanAbdulrazzaq.png",
		},
	},
	{
		name: "better-auth-instagram",
		url: "https://github.com/rajatsandeepsen/better-auth-instagram",
		description: "Instagram Provider for Better Auth",
		author: {
			name: "Rajat Sandeep",
			github: "rajatsandeepsen",
			avatar: "https://github.com/rajatsandeepsen.png",
		},
	},
	{
		name: "better-auth-zoho",
		url: "https://github.com/rajatsandeepsen/better-auth-zoho",
		description: "Zoho Provider for Better Auth",
		author: {
			name: "Rajat Sandeep",
			github: "rajatsandeepsen",
			avatar: "https://github.com/rajatsandeepsen.png",
		},
	},
	{
		name: "better-auth-snapchat",
		url: "https://github.com/rajatsandeepsen/better-auth-snapchat",
		description: "Snapchat Provider for Better Auth",
		author: {
			name: "Rajat Sandeep",
			github: "rajatsandeepsen",
			avatar: "https://github.com/rajatsandeepsen.png",
		},
	},
	{
		name: "BYO (byo-oss)",
		url: "https://byo.dev",
		description: "面向 better-auth 应用的开源软件包。",
		author: {
			name: "byo-oss",
			github: "byo-oss",
			avatar: "https://github.com/byo-oss.png",
		},
	},
	{
		name: "better-auth-email-challenge",
		url: "https://github.com/lapluviosilla/better-auth-email-challenge",
		description:
			"Passwordless, multi-device email challenge — one challenge completable by an approval link or OTP, with browser-bound session issuance for safe cross-device sign-in.",
		author: {
			name: "lapluviosilla",
			github: "lapluviosilla",
			avatar: "https://github.com/lapluviosilla.png",
		},
	},
	{
		name: "@better-geetest/better-auth-plugin-gt4",
		url: "https://github.com/typed-sigterm/better-geetest/tree/main/packages/better-auth-plugin-gt4",
		description:
			"Integrate GeeTest gt4 bot protection by adding captcha verification for key endpoints.",
		author: {
			name: "Typed SIGTERM",
			github: "typed-sigterm",
			avatar: "https://github.com/typed-sigterm.png",
		},
	},
	{
		name: "better-auth-evp",
		url: "https://github.com/qamarq/better-auth-evp",
		description:
			"Email Verification Protocol (Chrome origin trial) plugin - lets a supporting browser verify mailbox ownership in the background and sign the user in, with automatic fallback to any other sign-in method when unsupported.",
		author: {
			name: "qamarq",
			github: "qamarq",
			avatar: "https://github.com/qamarq.png",
		},
	},
	{
		name: "@eusend_dev/better-auth",
		url: "https://github.com/eusend-dev/eusend-better-auth",
		description:
			"Auth emails (verification, password reset, OTP, magic link, organization invitations) through eusend, an EU-hosted email API, with brandable templates, non-blocking sends, and optional contact sync for verified users.",
		author: {
			name: "eusend",
			github: "eusend-dev",
			avatar: "https://github.com/eusend-dev.png",
		},
	},
	{
		name: "@stellartools/betterauth-adapter",
		url: "https://github.com/payrouteshq/stellartools",
		description:
			"Integrate Stellar blockchain payments to your Better Auth setup.",
		author: {
			name: "Emmanuel Odii",
			github: "devodii",
			avatar: "https://github.com/devodii.png",
		},
	},
	{
		name: "@octopi-ai/better-enrollment",
		url: "https://github.com/OctopiAI/better-enrollment",
		description:
			"Invite-only sign-ups, role-merging invite links, and organization invites. Supports private (email-bound) and public (shareable, capped, revocable) invites, organization seat limits, and an append-only audit trail.",
		author: {
			name: "Talat Mahmud",
			github: "FalconiZzare",
			avatar: "https://github.com/FalconiZzare.png",
		},
	},
	{
		name: "good-webhooks",
		url: "https://github.com/pplytas/good-webhooks",
		description:
			"Authenticated webhook endpoint management with typed client APIs, scoped permissions, signing-secret rotation, and optional self-hosted delivery.",
		author: {
			name: "Panagiotis Plytas",
			github: "pplytas",
			avatar: "https://github.com/pplytas.png",
		},
	},
	{
		name: "better-auth-saml-idp",
		url: "https://github.com/mmcintosh/better-auth-saml-idp",
		description:
			"将 Better Auth 转换为 SAML 2.0 身份提供者，供 Microsoft 365、Google Workspace、Okta、Salesforce、AWS 等服务提供者使用。支持 SP 注册表、元数据导入、签名和加密断言、单点注销以及增强式多因素认证。",
		author: {
			name: "Mark McIntosh",
			github: "mmcintosh",
			avatar: "https://github.com/mmcintosh.png",
		},
	},
	{
		name: "better-auth-multi-tenant",
		url: "https://github.com/Weesofficial/better-auth-multi-tenant",
		description:
			"通过子域名、自定义域名或路径实现多租户：从请求中解析租户，将每个会话绑定到对应租户，拒绝跨租户请求和未绑定会话，并将组织、管理员、SSO 和 API 密钥插件限制在租户范围内。",
		author: {
			name: "Weesofficial",
			github: "Weesofficial",
			avatar: "https://github.com/Weesofficial.png",
		},
	},
	{
		name: "better-auth-captcha",
		url: "https://github.com/klynglabs/better-auth-captcha",
		description:
			"验证码插件的客户端部分。可在后台完成 Cloudflare Turnstile、reCAPTCHA v3、hCaptcha 或 CaptchaFox 挑战，并自动将令牌附加到受保护请求中。需要 better-auth 1.7 或更高版本。",
		author: {
			name: "aarmful",
			github: "aarmful",
			avatar: "https://github.com/aarmful.png",
		},
	},
	{
		name: "tauri-plugin-better-auth",
		url: "https://github.com/laakal/tauri-plugin-better-auth",
		description:
			"为 Tauri 桌面应用接入 Better Auth：通过浏览器和 PKCE 登录，再经由深层链接或 loopback 返回；会话保存在 Rust 端（操作系统钥匙串），webview 不会接触令牌。支持 Tauri 2（0.1）和 Tauri 3 alpha（0.2）。",
		author: {
			name: "Enes Koç",
			github: "laakal",
			avatar: "https://github.com/laakal.png",
		},
	},
	{
		name: "better-auth-loginllama",
		url: "https://github.com/joshghent/better-auth-loginllama",
		description:
			"使用 LoginLlama 对每次邮箱/密码登录进行账户接管风险评分（Tor、VPN、不可能的旅行、机器人），并在创建会话前阻止高风险登录。API 响应慢或不可用时会允许请求通过。",
		author: {
			name: "Josh Ghent",
			github: "joshghent",
			avatar: "https://github.com/joshghent.png",
		},
	},
	{
		name: "better-auth-waitlist",
		url: "https://github.com/slargat/better-auth-waitlist",
		description:
			"完整的候补名单功能：实时队列和排位、状态链接、推荐、一次性邀请、管理工具，以及适用于所有注册方式的邀请制注册。",
		author: {
			name: "Seifeddine Largat",
			github: "slargat",
			avatar: "https://github.com/slargat.png",
		},
	},
	{
		name: "better-auth-trustware",
		url: "https://github.com/danielmerja/better-auth-trustware",
		description:
			"通过 Trustware 为 Better Auth 处理加密货币账单：支持带续订发票和宽限期的订阅、一次性购买、按比例计费的套餐变更、试用、组织账单，以及功能和用量限制访问控制。",
		author: {
			name: "Daniel Merja",
			github: "danielmerja",
			avatar: "https://github.com/danielmerja.png",
		},
	},
	{
		name: "@mockatoo/connect-better-auth",
		url: "https://github.com/mockatoo/connectors/tree/main/packages/connect-better-auth",
		description:
			"用于开发、端到端测试、CI 和编程代理的托管 OAuth 模拟提供者。可直接模拟 Google、GitHub、Microsoft、Apple、Discord、LinkedIn、X 和 Facebook 提供者，无需注册应用或使用真实账户，应用代码和实际令牌交换流程也无需更改。",
		author: {
			name: "Tianhui Michael Li",
			github: "tianhuil",
			avatar: "https://github.com/tianhuil.png",
		},
	},
	{
		name: "@mailkite/better-auth-inbox",
		url: "https://github.com/mailkite/mailkite-better-auth-inbox",
		description:
			"为应用提供真实邮箱。通过经过签名验证的 webhook 接收邮件，并通过受会话范围限制的端点列出、读取、整理邮件线程和回复邮件；权限可按用户或组织划分。",
		author: {
			name: "MailKite",
			github: "mailkite",
			avatar: "https://github.com/mailkite.png",
		},
	},
	{
		name: "@seereal/better-auth",
		url: "https://github.com/SeeReal-email/integrations/tree/main/better-auth",
		description:
			"通过 SeeReal API，在注册、魔法链接、邮箱 OTP 和更改邮箱时拦截一次性、无法投递或拼写有误的邮箱地址。API 响应缓慢或不可用时放行。",
		author: {
			name: "SeeReal",
			github: "SeeReal-email",
			avatar: "https://github.com/SeeReal-email.png",
		},
	},
	{
		name: "vpndetection-better-auth",
		url: "https://github.com/vpndetection-io/sdk-nodejs-better-auth",
		description:
			"通过 VPNDetection API 检查每次注册的来源地址，在创建用户前对您选择的地址类型（VPN、Tor、中继、代理或托管服务）返回 403 并拒绝注册。API 响应缓慢或不可用时放行。",
		author: {
			name: "VPNDetection",
			github: "vpndetection-io",
			avatar: "https://github.com/vpndetection-io.png",
		},
	},
	{
		name: "@agentregistrar/better-auth-wag",
		url: "https://github.com/agentregistrar/better-auth-wag",
		description:
			"OAuth Provider 配套插件，支持工作负载授权许可（WAG / RFC 7523 jwt-bearer）和 MCP 企业托管授权（ID-JAG）。",
		author: {
			name: "Agent Registrar",
			github: "agentregistrar",
			avatar: "https://github.com/agentregistrar.png",
		},
	},
	{
		name: "better-auth-claude-billing",
		url: "https://github.com/uziiuzair/better-auth-claude-billing",
		description:
			"Claude 平台关联计费：用户关联自己的 Claude 组织，您代其发起的 Claude API 调用将向该组织计费，无需交换 API 密钥。",
		author: {
			name: "Uzair Hayat",
			github: "uziiuzair",
			avatar: "https://github.com/uziiuzair.png",
		},
	},
	{
		name: "better-auth-nitro-ui",
		url: "https://github.com/rohanskalkat/better-auth-nitro-ui",
		description:
			"在 iOS、Android 和 macOS 的 NitroUI 应用中运行 Better Auth 的服务端和客户端插件，支持安全存储 Cookie、浏览器 OAuth 会话、深层链接和重新获取会话。",
		author: {
			name: "rohanskalkat",
			github: "rohanskalkat",
			avatar: "https://github.com/rohanskalkat.png",
		},
	},
	{
		name: "better-auth-rebac",
		url: "https://github.com/JonasLaux/better-auth-rebac",
		description:
			"为单个资源提供类型安全的基于关系的授权，将直接角色和团队角色存储在同一张 PostgreSQL 表中。",
		author: {
			name: "Jonas Laux",
			github: "JonasLaux",
			avatar: "https://github.com/JonasLaux.png",
		},
	},
	{
		name: "internetdata-better-auth",
		url: "https://github.com/internetdata/sdk-nodejs-better-auth",
		description:
			"通过 InternetData API 查询每次注册的来源地址，在创建用户前对匹配规则的地址（国家、网络、VPN、代理、Tor 或托管地址）返回 403 并拒绝注册。API 响应缓慢或不可用时放行。",
		author: {
			name: "InternetData",
			github: "internetdata",
			avatar: "https://github.com/internetdata.png",
		},
	},
	{
		name: "@rolebook/better-auth",
		url: "https://github.com/rolebook-authz/rolebook/tree/main/packages/better-auth",
		description:
			"为 Better Auth 应用提供授权功能，支持基于角色和属性的权限、资源共享及邀请，数据存储在您自己的数据库中。",
		author: {
			name: "Rolebook",
			github: "rolebook-authz",
			avatar: "https://github.com/rolebook-authz.png",
		},
	},
	{
		name: "better-nudge",
		url: "https://github.com/Benoitded/better-nudge",
		description:
			"用代码编写提醒邮件序列，默认试运行，支持一键退订、邮件偏好设置以及在管理界面中预览并正式启用。",
		author: {
			name: "Benoitded",
			github: "Benoitded",
			avatar: "https://github.com/Benoitded.png",
		},
	},
	{
		name: "@studid/better-auth-studid",
		url: "https://github.com/andrwagn/better-auth-studid",
		description:
			"通过高校账户登录。用户使用自己的高校账户登录（支持 SAML、eduGAIN 和数千所院校），用户记录中会包含所属院校、角色（学生、职员、教师）以及稳定的匿名 ID。",
		author: {
			name: "Studid",
			github: "andrwagn",
			avatar: "https://github.com/andrwagn.png",
		},
	},
];

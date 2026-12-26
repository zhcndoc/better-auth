# @better-auth/mcp

## 1.7.32

### Patch Changes

- Updated dependencies [[`8500328`](https://github.com/better-auth/better-auth/commit/8500328138e805c6b02d3468984cb5aa30fd02eb)]:
  - @better-auth/oauth-provider@1.7.32

## 1.7.31

### Patch Changes

- Updated dependencies [[`c39714b`](https://github.com/better-auth/better-auth/commit/c39714b7537becd95438459c55054eca1006bdb5), [`054ac0e`](https://github.com/better-auth/better-auth/commit/054ac0ed9d56efc91af165bb866f2687b39ec968), [`dc7e2c3`](https://github.com/better-auth/better-auth/commit/dc7e2c3a6e303e1006bef66edd7058968c114b3b)]:
  - @better-auth/oauth-provider@1.7.31

## 1.7.30

### Patch Changes

- Updated dependencies [[`8ef56c6`](https://github.com/better-auth/better-auth/commit/8ef56c6d96cb984c0ba75a0255d2e62a46e57981), [`fd72b12`](https://github.com/better-auth/better-auth/commit/fd72b12a4999e4e69c48b92eab363db6d8bf63d5)]:
  - @better-auth/oauth-provider@1.7.30

## 1.7.29

### Patch Changes

- Updated dependencies [[`bde96d1`](https://github.com/better-auth/better-auth/commit/bde96d18d5f64b956d190e5cf092db50e862781a), [`1e05684`](https://github.com/better-auth/better-auth/commit/1e05684af9f0f7fc226651d2453283f5b06dc740)]:
  - @better-auth/oauth-provider@1.7.29

## 1.7.28

### Patch Changes

- Updated dependencies [[`f62411e`](https://github.com/better-auth/better-auth/commit/f62411e874cd4ec88ece36b1612381bd696e3e56), [`2ba7622`](https://github.com/better-auth/better-auth/commit/2ba762276c39db0ed5e5de3e8180fd3f85039921), [`ddec4d7`](https://github.com/better-auth/better-auth/commit/ddec4d7c4630681eb18fec2284fd80ea02f50291), [`dd557b6`](https://github.com/better-auth/better-auth/commit/dd557b6a5739181980aa33a0b2858efb258544ac), [`c870302`](https://github.com/better-auth/better-auth/commit/c87030213b959e86c416896f6c7beeeae080e490), [`c870302`](https://github.com/better-auth/better-auth/commit/c87030213b959e86c416896f6c7beeeae080e490)]:
  - @better-auth/oauth-provider@1.7.28

## 1.7.27

### Patch Changes

- Updated dependencies [[`89e01c8`](https://github.com/better-auth/better-auth/commit/89e01c84249dcb920464b51d4aaff6a8386c8ef1), [`2a11b26`](https://github.com/better-auth/better-auth/commit/2a11b2687640211b38ba999fdf791e24af5775a0), [`0706b66`](https://github.com/better-auth/better-auth/commit/0706b6660308e2313d1b6dd37acdaa75ad5b5ef0), [`9f4dece`](https://github.com/better-auth/better-auth/commit/9f4dece3684f4a4a16cdd7720f705ab5cae2e15c), [`260b869`](https://github.com/better-auth/better-auth/commit/260b86979594b89a983c24daf90e9ff4efb290b6), [`ca5f6b4`](https://github.com/better-auth/better-auth/commit/ca5f6b4376c08272206f64e3cb8c380cfa749964), [`ca5f6b4`](https://github.com/better-auth/better-auth/commit/ca5f6b4376c08272206f64e3cb8c380cfa749964), [`b89c0d2`](https://github.com/better-auth/better-auth/commit/b89c0d26e777470d0b1f9a0baecbec8cf1842768), [`0c6305e`](https://github.com/better-auth/better-auth/commit/0c6305e21225d58e7e42c71469a6c366fa02e69f), [`7db8d0b`](https://github.com/better-auth/better-auth/commit/7db8d0b563f09b0742d26f9b5aa7cb12d4152708), [`7db8d0b`](https://github.com/better-auth/better-auth/commit/7db8d0b563f09b0742d26f9b5aa7cb12d4152708), [`32b8b6e`](https://github.com/better-auth/better-auth/commit/32b8b6e7448a5715a3588e23c3c62fc5eadeade1), [`3a7e13c`](https://github.com/better-auth/better-auth/commit/3a7e13c5ed47e224d29ce2b64495f95e4b1212c9), [`70a7143`](https://github.com/better-auth/better-auth/commit/70a7143729b3852b656fa1c36c9e2c8cb91797da), [`929e29f`](https://github.com/better-auth/better-auth/commit/929e29f8987cd37287136201e8ad4d2a7b4ca174), [`2a11b26`](https://github.com/better-auth/better-auth/commit/2a11b2687640211b38ba999fdf791e24af5775a0), [`dd04a88`](https://github.com/better-auth/better-auth/commit/dd04a88384d8ac8f935c47872318a3dac000f43b), [`297ef88`](https://github.com/better-auth/better-auth/commit/297ef887c91c3d19876019db7e63f51bb81b2a78), [`297ef88`](https://github.com/better-auth/better-auth/commit/297ef887c91c3d19876019db7e63f51bb81b2a78), [`50f7240`](https://github.com/better-auth/better-auth/commit/50f72404050f327715b0089491118d2c62875b7e)]:
  - @better-auth/oauth-provider@1.7.27

## 1.7.26

### Patch Changes

- [#12624](https://github.com/better-auth/better-auth/pull/12624) [`7604fd4`](https://github.com/better-auth/better-auth/commit/7604fd45d8587699bdba74705a93e66a01ac4c6b) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - The OAuth provider and `requireMcpAuth` no longer cache keys returned by a custom JWT plugin `adapter.getJwks`, so keys it returns for one tenant or request can no longer verify a token presented in another. They now call it on every verification; cache inside the store if reads are expensive. The built-in database store is still cached.

- [#12624](https://github.com/better-auth/better-auth/pull/12624) [`7604fd4`](https://github.com/better-auth/better-auth/commit/7604fd45d8587699bdba74705a93e66a01ac4c6b) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - A custom JWT plugin `adapter.getJwks` again receives the request being verified when the OAuth provider reads signing keys for introspection, revocation, or end-session, and when `requireMcpAuth` verifies a token. Since 1.7.25 it received only the auth context, without `request` or `headers`, so a key store that picks keys by the request's host or headers found none.

- Updated dependencies [[`f242834`](https://github.com/better-auth/better-auth/commit/f2428340b9b58609401d3c4a06b0779684687248), [`d04ea26`](https://github.com/better-auth/better-auth/commit/d04ea262d2c39df5ef76d433dca6a44dfa84ed1e), [`7604fd4`](https://github.com/better-auth/better-auth/commit/7604fd45d8587699bdba74705a93e66a01ac4c6b), [`7604fd4`](https://github.com/better-auth/better-auth/commit/7604fd45d8587699bdba74705a93e66a01ac4c6b), [`eca5b9c`](https://github.com/better-auth/better-auth/commit/eca5b9cc02fe97d32de3130e31fec2bc17269335), [`1904081`](https://github.com/better-auth/better-auth/commit/1904081ba517707eeaa6a0a44c483102ca82c884), [`b9369e5`](https://github.com/better-auth/better-auth/commit/b9369e5c4756d3def4d0796d537b56c6975e4f1a), [`b0cda69`](https://github.com/better-auth/better-auth/commit/b0cda692bc85ce5425c2cbdb43fe26aeef307844)]:
  - @better-auth/oauth-provider@1.7.26

## 1.7.25

### Patch Changes

- [#12587](https://github.com/better-auth/better-auth/pull/12587) [`75c0821`](https://github.com/better-auth/better-auth/commit/75c0821fa61c8ed0ea20f1027d5ad42d16e0daae) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - DPoP now works on deployments that keep verification values only in secondary storage. Before, every request with a DPoP proof to the OAuth provider, UserInfo, or `requireMcpAuth` failed with a 500 error unless `verification.storeInDatabase: true` was set. Used proofs are now recorded in secondary storage, so a replayed proof is still rejected across instances. `createDpopReplayStore` now also accepts the auth context, as `createDpopReplayStore(await auth.$context)`, and picks the same storage.

- Updated dependencies [[`75c0821`](https://github.com/better-auth/better-auth/commit/75c0821fa61c8ed0ea20f1027d5ad42d16e0daae), [`ad07edd`](https://github.com/better-auth/better-auth/commit/ad07edda1bcb4b5e40368989aa70801839a5926b), [`7fab39e`](https://github.com/better-auth/better-auth/commit/7fab39e988eb0e57378f6138875c1ddc82e44697), [`7fab39e`](https://github.com/better-auth/better-auth/commit/7fab39e988eb0e57378f6138875c1ddc82e44697), [`7fab39e`](https://github.com/better-auth/better-auth/commit/7fab39e988eb0e57378f6138875c1ddc82e44697)]:
  - @better-auth/oauth-provider@1.7.25

## 1.7.24

### Patch Changes

- [#12502](https://github.com/better-auth/better-auth/pull/12502) [`0597f4c`](https://github.com/better-auth/better-auth/commit/0597f4c2f3e576c90e22866bfcf81384c7af308f) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - Official packages now accept any `better-call` 1.4 patch release from 1.4.5 as a peer.

- Updated dependencies [[`0597f4c`](https://github.com/better-auth/better-auth/commit/0597f4c2f3e576c90e22866bfcf81384c7af308f), [`d7f831c`](https://github.com/better-auth/better-auth/commit/d7f831cdd4ae3a5ebf591641d34a0b2561316aa8), [`87ede79`](https://github.com/better-auth/better-auth/commit/87ede7984d4df152ae3c0f5a58a2d08299b24281), [`3dcbc10`](https://github.com/better-auth/better-auth/commit/3dcbc1044cf8bf2d51bd73273581a980c5400591)]:
  - @better-auth/oauth-provider@1.7.24

## 1.7.23

### Patch Changes

- [#12525](https://github.com/better-auth/better-auth/pull/12525) [`06925b3`](https://github.com/better-auth/better-auth/commit/06925b35dd14ca39e2080fb2b8e85c14f5c2931b) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - Answer a DPoP request whose token lacks a required scope with a `DPoP` challenge. Before, the `insufficient_scope` 403 always carried a `Bearer` challenge, even when the client sent a valid DPoP-bound token and proof. The `DPoP` challenge keeps `error="insufficient_scope"` and the missing scopes in `scope`, so the client can still authorize again for them. Like other `DPoP` challenges, it lists the accepted proof algorithms in `algs` and has no `resource_metadata`. A `Bearer` request still gets the `Bearer` challenge with `resource_metadata`. This applies when `createResourceServerChallenge` receives the failed `request`, which the resource client's `verifyAccessTokenRequest`, `requireMcpAuth`, and `createMcpProtectedRequestHandler` pass automatically, including for an `insufficient_scope` error thrown by an MCP tool handler.

- [#12521](https://github.com/better-auth/better-auth/pull/12521) [`7c61c40`](https://github.com/better-auth/better-auth/commit/7c61c40534b878f6e53d50daf03fba5db6fbdd59) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - Browser clients on another origin can now read resource-server and MCP `WWW-Authenticate` challenges. `createResourceServerChallenge`, and the resource client and MCP helpers built on it, now send `Access-Control-Expose-Headers: WWW-Authenticate` with every Bearer, `insufficient_scope`, and `DPoP` challenge. If your CORS layer sets its own `Access-Control-Expose-Headers`, include `WWW-Authenticate` in it.

- [#12504](https://github.com/better-auth/better-auth/pull/12504) [`35135c6`](https://github.com/better-auth/better-auth/commit/35135c64d2f9bb8c4bf7c464cc9f66d0bf1c1a7a) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - The `dpop.replayStore` JSDoc on `createMcpProtectedRequestHandler` now says the default store is in memory and safe only for a single long-lived instance, and that multi-instance or serverless deployments should pass a shared store such as `createDpopReplayStore(internalAdapter)`.

- [#12501](https://github.com/better-auth/better-auth/pull/12501) [`cfa73e9`](https://github.com/better-auth/better-auth/commit/cfa73e90fae636f22179b933c29171bada503515) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - `requireMcpAuth` now accepts tokens when the JWT plugin publishes its keys at `jwks.remoteUrl`. It fetches the keys from that URL instead of the auth server's own `/jwks` endpoint, which the JWT plugin disables in that setup.

- [#12501](https://github.com/better-auth/better-auth/pull/12501) [`cfa73e9`](https://github.com/better-auth/better-auth/commit/cfa73e90fae636f22179b933c29171bada503515) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - `requireMcpAuth` now reads the signing keys from the auth instance instead of requesting its own `/jwks` endpoint, so MCP routes served from the same app as the auth server no longer fail with a 500 on runtimes that block requests to their own hostname, such as a single Cloudflare Worker.

  Set `jwksUrl` to keep fetching the keys over HTTP.

- Updated dependencies [[`b9c259b`](https://github.com/better-auth/better-auth/commit/b9c259b61d453a2ca604b2f054e05e0d0a653625), [`06925b3`](https://github.com/better-auth/better-auth/commit/06925b35dd14ca39e2080fb2b8e85c14f5c2931b), [`7c61c40`](https://github.com/better-auth/better-auth/commit/7c61c40534b878f6e53d50daf03fba5db6fbdd59), [`be0d01c`](https://github.com/better-auth/better-auth/commit/be0d01c8c254dbde2ec35975cd72ac437245b256), [`2959544`](https://github.com/better-auth/better-auth/commit/295954490665cdef7f25f0ec0f7fa671b368bc45)]:
  - @better-auth/oauth-provider@1.7.23

## 1.7.22

### Patch Changes

- [#12447](https://github.com/better-auth/better-auth/pull/12447) [`5976842`](https://github.com/better-auth/better-auth/commit/59768427a963413f1a7a4eb7595b00b395713770) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - Answer a failed request that used the `DPoP` authorization scheme with a `DPoP` challenge. Before, an expired, revoked, or otherwise invalid DPoP-bound token got a `Bearer` challenge, which a client that supports only DPoP might not act on. `createResourceServerChallenge` accepts a new `request` option, either the failed `Request` or `{ authorizationHeader }`, and reads the scheme from it. The resource client's `verifyAccessTokenRequest`, `requireMcpAuth`, and `createMcpProtectedRequestHandler` pass it automatically.

- Updated dependencies [[`5976842`](https://github.com/better-auth/better-auth/commit/59768427a963413f1a7a4eb7595b00b395713770), [`e9d8e59`](https://github.com/better-auth/better-auth/commit/e9d8e5977cb37ab1aa3824f1bb67b5c99a444e9b), [`1393028`](https://github.com/better-auth/better-auth/commit/139302823057cdf9693bca48735fca99faf3ccfd)]:
  - @better-auth/oauth-provider@1.7.22

## 1.7.21

### Patch Changes

- Updated dependencies [[`4739122`](https://github.com/better-auth/better-auth/commit/4739122fa67c77cde71c4d1b60d84483fc1bf11b), [`fd66861`](https://github.com/better-auth/better-auth/commit/fd66861c353574418a7bf48e0b79c0ebe4251c1c), [`db930d9`](https://github.com/better-auth/better-auth/commit/db930d90115a1d6182bac83a3f010205d86baa3b), [`900195d`](https://github.com/better-auth/better-auth/commit/900195df3f1313d84301f7b7dc4997845e568a8e), [`9362c0d`](https://github.com/better-auth/better-auth/commit/9362c0d42e7f65a1dbfd6318360cd97ea9dd9d5b), [`b0ced9d`](https://github.com/better-auth/better-auth/commit/b0ced9d2576db02f5c41b493e07e847d5a260e4d), [`79d61b0`](https://github.com/better-auth/better-auth/commit/79d61b0fb0ff3750ec42aa1ef5cd136f573c996b)]:
  - @better-auth/oauth-provider@1.7.21

## 1.7.20

### Patch Changes

- Updated dependencies [[`a3f50d0`](https://github.com/better-auth/better-auth/commit/a3f50d064dd3bd1ee8a83a687ea54428aaec8997), [`dc07ae4`](https://github.com/better-auth/better-auth/commit/dc07ae4565205d27589cb285052455ede56ce3f7), [`1a368a1`](https://github.com/better-auth/better-auth/commit/1a368a15350814822126ca5e4db05772784c9ed8)]:
  - @better-auth/oauth-provider@1.7.20

## 1.7.19

### Patch Changes

- [#12322](https://github.com/better-auth/better-auth/pull/12322) [`76e6a20`](https://github.com/better-auth/better-auth/commit/76e6a207e912a7719067eed81ad71b8ea26af79e) Thanks [@bytaesu](https://github.com/bytaesu)! - Fixed MCP rejecting plain-HTTP `resource` URLs on `.localhost` subdomains as non-HTTPS.

- Updated dependencies [[`76f9d55`](https://github.com/better-auth/better-auth/commit/76f9d554b371c3c7874ccfa54af97a4d4f3db82b), [`b0f795a`](https://github.com/better-auth/better-auth/commit/b0f795a0bbb934b35a7f2601a8853f5a48fbe7ca), [`6080a5e`](https://github.com/better-auth/better-auth/commit/6080a5e542db35016bf8309bc89b033db823f0b3)]:
  - @better-auth/oauth-provider@1.7.19

## 1.7.18

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.18

## 1.7.17

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.17

## 1.7.16

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.16

## 1.7.15

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.15

## 1.7.14

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.14

## 1.7.13

### Patch Changes

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.13

## 1.7.12

### Patch Changes

- [#11934](https://github.com/better-auth/better-auth/pull/11934) [`2a576f3`](https://github.com/better-auth/better-auth/commit/2a576f39dc6a3c278e28b6ee004c40396b4bab7c) Thanks [@bytaesu](https://github.com/bytaesu)! - `requireMcpAuth` now accepts only OAuth access tokens and rejects session JWTs from the JWT plugin, even when they share the issuer and audience.

- Updated dependencies []:
  - @better-auth/oauth-provider@1.7.12

## 1.7.11

### Patch Changes

- Updated dependencies [[`a1f6f0b`](https://github.com/better-auth/better-auth/commit/a1f6f0bf19ba1be85e977d891d0f0ca43723c0a3), [`37debaa`](https://github.com/better-auth/better-auth/commit/37debaa8a17d11d05f8eeabdb94877a4b1575a1d)]:
  - @better-auth/oauth-provider@1.7.11

## 1.7.10

### Patch Changes

- Updated dependencies [[`cdd491b`](https://github.com/better-auth/better-auth/commit/cdd491b9d023f57f511d2905e0dcf55f565666d6), [`44f14bb`](https://github.com/better-auth/better-auth/commit/44f14bbf82be7352bdafbd78ebdcfa90850eaab0), [`fe550a9`](https://github.com/better-auth/better-auth/commit/fe550a9c57fa0454c6234cd9e46af4ed9eef9201), [`99cdfe7`](https://github.com/better-auth/better-auth/commit/99cdfe7c2e6bb3b8556b1ea8c3a336369cba6976), [`906c32f`](https://github.com/better-auth/better-auth/commit/906c32f4b595c01f14917f753a79b77a068f36f0), [`2fa7e2f`](https://github.com/better-auth/better-auth/commit/2fa7e2f8bb603c1013855d43888ec54f6a442ba4), [`8f3da46`](https://github.com/better-auth/better-auth/commit/8f3da46ae5b1fe577b38bd7952af1116af3087ff), [`963b7f9`](https://github.com/better-auth/better-auth/commit/963b7f9417d676725215ce97e9910370f18d5477), [`e34b828`](https://github.com/better-auth/better-auth/commit/e34b8282747b3b0148b011be4c2f8b07364788a7), [`f42c0c2`](https://github.com/better-auth/better-auth/commit/f42c0c220d42fbfcb672c492e5ef1d2b29da3d2f), [`4d7da0b`](https://github.com/better-auth/better-auth/commit/4d7da0bef84d78e39e855efabbe913067225ce8f)]:
  - @better-auth/oauth-provider@1.7.10

## 1.7.9

### Patch Changes

- Updated dependencies [[`54a0994`](https://github.com/better-auth/better-auth/commit/54a09948e8a98f9166b650f791b083818c3dab27), [`0a1a87e`](https://github.com/better-auth/better-auth/commit/0a1a87e388c0b50c8d18f3c411c6963c205b11f1)]:
  - @better-auth/oauth-provider@1.7.9

## 1.7.8

### Patch Changes

- [#11635](https://github.com/better-auth/better-auth/pull/11635) [`a5d582a`](https://github.com/better-auth/better-auth/commit/a5d582aaffce1a7457e3da0835a046ba6738c442) Thanks [@gustavovalverde](https://github.com/gustavovalverde)! - Projects that enable `exactOptionalPropertyTypes` with `skipLibCheck: false` no longer get a TS2430 error from the `@better-auth/mcp` type declarations.

- [#10266](https://github.com/better-auth/better-auth/pull/10266) [`c68b2cd`](https://github.com/better-auth/better-auth/commit/c68b2cd8a5a03012ea77071ce74a7708210ea5a9) Thanks [@shiminshen](https://github.com/shiminshen)! - Projects that enable `exactOptionalPropertyTypes` can use the `oauthProvider()` and `mcp()` plugins again. Since 1.7.0, adding either plugin to `betterAuth()` failed to type-check with a TS2322 error.

- Updated dependencies [[`4175b34`](https://github.com/better-auth/better-auth/commit/4175b34a8f70d5abb542ac7fc205dc42f564c03a), [`369176e`](https://github.com/better-auth/better-auth/commit/369176e7f6201b4170269991bd3a14d3722eda41), [`6214610`](https://github.com/better-auth/better-auth/commit/62146108c70bbba57aab034bc79f98f016147e78), [`847acd0`](https://github.com/better-auth/better-auth/commit/847acd02bb2d6d17e757ab2b44a837fa0c3ba669), [`c68b2cd`](https://github.com/better-auth/better-auth/commit/c68b2cd8a5a03012ea77071ce74a7708210ea5a9), [`1a9be41`](https://github.com/better-auth/better-auth/commit/1a9be41d184ee2fcbc7f39b1ef1ab5cb492f7147), [`38f3bb3`](https://github.com/better-auth/better-auth/commit/38f3bb34af7de8b17078a5d4e26bf2f430337b58), [`38f3bb3`](https://github.com/better-auth/better-auth/commit/38f3bb34af7de8b17078a5d4e26bf2f430337b58), [`aaf0d7d`](https://github.com/better-auth/better-auth/commit/aaf0d7da3e854ab6e19c184b682308d4f024e4f0)]:
  - @better-auth/oauth-provider@1.7.8

## 1.7.7

### Patch Changes

- Updated dependencies [[`683ac1d`](https://github.com/better-auth/better-auth/commit/683ac1ddc31f1007171b045230827edb08b99f91), [`b26057e`](https://github.com/better-auth/better-auth/commit/b26057e23a3c4fc8c97c346857751564d57324c6)]:
  - @better-auth/oauth-provider@1.7.7

## 1.7.6

### 补丁变更

- 更新的依赖项 []：
  - @better-auth/oauth-provider@1.7.6

## 1.7.5

### 补丁变更

- 更新的依赖项 []：
  - @better-auth/oauth-provider@1.7.5

## 1.7.4

### 补丁变更

- 更新的依赖项 []：
  - @better-auth/oauth-provider@1.7.4

## 1.7.3

### 补丁变更

- 更新的依赖项 [[`4d09d50`](https://github.com/better-auth/better-auth/commit/4d09d502254f1bfe65dafc8d813d803225429c4a)]：
  - @better-auth/oauth-provider@1.7.3

## 1.7.2

### 补丁变更

- 更新的依赖项 [[`bb8d7c4`](https://github.com/better-auth/better-auth/commit/bb8d7c4541992baedd53325761e19a919a805fc7)，[`fced1a5`](https://github.com/better-auth/better-auth/commit/fced1a5d360c14e6358f88dedc9014ff862873f1)]：
  - @better-auth/oauth-provider@1.7.2

## 1.7.1

### 补丁变更

- 更新的依赖项 []：
  - @better-auth/oauth-provider@1.7.1

## 1.7.0

### 次要变更

- [#10577](https://github.com/better-auth/better-auth/pull/10577) [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - OAuth 客户端现在会存储 `applicationType`，并在 OAuth 元数据中将其公开为 `application_type`。身份验证方式仅由 `tokenEndpointAuthMethod` 决定：`"none"` 表示公开客户端，其他所有方式都表示机密客户端。已移除旧版 `type` 和 `public` 字段。

  `OAuthClient` 不再具有兜底字符串索引。请使用命名交叉类型（例如 `OAuthClient & YourExtensionMetadata`）显式建模自定义 wire 扩展；旧版 `type` 和 `public` 字段不再能作为未知附加字段通过类型检查。
  - 动态、管理员和用户管理的注册中，如果省略 `application_type`，默认值为 `web`。Client ID Metadata Documents 会将省略的值保留为 `null`。
  - Web 重定向要求使用 HTTPS，且主机不能是环回地址。Native 重定向接受已声明的 HTTPS URL、精确匹配的 HTTP 环回主机，或反向域名私用方案。
  - 注册资源选项用于控制资源链接。`mcp()` 默认会添加其受保护资源，因此符合标准的客户端不再需要 `resources` 扩展。
  - `mcp()` 不再启用未经身份验证的 Dynamic Client Registration。将 `mcp()` 与 `cimd()` 组合使用以启用 Client ID Metadata Documents，或显式启用两个 DCR 标志。

  此版本需要数据库迁移。添加 `applicationType` 和可空的 `clientDiscoveryId`；将旧版 `web` 和 `native` 值直接映射，将 `user-agent-based` 映射为 `NULL` 以便手动重新分类，且绝不能从 `public` 推导其值。仅根据已知的发现来源设置 `clientDiscoveryId`，绝不能通过检查 HTTPS 客户端 ID 来设置。在添加新的复合唯一索引之前，请对现有的 `(clientId, resourceId)` 链接去重，然后删除旧版列。使用自定义架构映射的部署必须手动应用此回填。

  机器对机器的作用域权限现在单独存储在可空的 `oauthClient.clientCredentialsScopes` 中。缺失、`NULL` 和空值都会拒绝签发 `client_credentials` 令牌。只有管理员创建和更新端点会公开 `client_credentials_scopes`，且分配非空值需要 `clientPrivileges` 批准新的 `configure-client-credentials-scopes` 操作。DCR、CIMD 和用户管理的注册不能分配此字段；CIMD 刷新会保留现有的管理员拥有值。移除 `clientCredentialGrantDefaultScopes`，将每个现有客户端回填为 `[]`，将 `[]` 配置为新行的默认值，然后在审核客户端后显式分配每个获批的机器作用域。

- [#10577](https://github.com/better-auth/better-auth/pull/10577) [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - 遇到作用域限制的 MCP 客户端现在可以明确得知需要申请哪些作用域。缺少受保护作用域时会返回 `403`，并附带 RFC 6750 `insufficient_scope` `WWW-Authenticate` 挑战，其中会列出所有缺失的作用域。客户端可以将这些作用域合并到一次授权请求中，而不必为每个作用域分别打开一次浏览器重定向。
  - 通过 `RequireMcpAuthOptions` 或匹配的 `createMcpProtectedRequestHandler` 验证器选项中的 `requiredScopes` 配置受保护作用域。默认仍要求精确匹配；`isScopeSatisfied` 可定义层级策略。
  - 当某项操作动态确定所需作用域时，请使用 `createInsufficientScopeError`。`createResourceServerChallenge` 会将该信号和已识别的令牌错误转换为安全的 RFC 6750 挑战。
  - 仅将 `challengeScopes` 用作未经身份验证时的挑战提示。

  处理器生成的响应、普通权限拒绝、配置失败以及无关的抛出值都会保留其原始状态和身份。

- [#9992](https://github.com/better-auth/better-auth/pull/9992) [`e53582c`](https://github.com/better-auth/better-auth/commit/e53582ce55a0ddbca62f52efeb3459523816f222) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - MCP 插件从 `better-auth` 移至独立包 `@better-auth/mcp`，并基于 `@better-auth/oauth-provider` 构建。请从包根目录导入授权插件和受保护请求辅助函数。内置的 MCP 客户端（`createMcpAuthClient` 及其适配器）已移除；MCP 协议和传输客户端请使用官方版本 2 的 `@modelcontextprotocol/client` 和 `@modelcontextprotocol/server` 包。OAuth 端点从 `/mcp/*` 移至 `/oauth2/*`，发现端点位于 `/.well-known/oauth-authorization-server`，受保护资源元数据位于 `/.well-known/oauth-protected-resource`。基于发现机制的 MCP 客户端会自动获取新的位置。

  共享身份验证路由辅助函数从 `withMcpAuth` 重命名为 `requireMcpAuth`。独立的受保护资源工厂从 `mcpHandler` 重命名为 `createMcpProtectedRequestHandler`；请传入一个扁平的 `McpProtectedRequestHandlerOptions` 对象，其中包含 `issuer`、单个 `audience`、可选的 `jwtVerifyOptions`、令牌验证字段和挑战字段。其回调会接收 `accessTokenClaims`。`requireMcpAuth` 会根据已发布的 JWKS 验证访问令牌，为 DPoP 绑定令牌验证 DPoP 证明，并将已验证的访问令牌声明传递给处理器。

  `createInsufficientScopeError` 现在会在构造错误时，根据 RFC 6750 `error_description` 字符集验证自定义描述。无效描述会抛出 `TypeError("invalid error_description")`，避免错误进入资源挑战序列化流程。

  MCP 2026-07-28 使用无状态请求和响应传输。使用版本 2 的 `@modelcontextprotocol/server` 提供 MCP 路由，使用 `legacy: "reject"` 配置 `createMcpHandler`，用 `requireMcpAuth` 包装，并且只导出 `POST`。移除 MCP 路由的 `GET` 和 `DELETE` 导出，以及 `redisUrl` 等会话存储选项。OAuth 客户端、许可、授权码、刷新令牌和安全记录仍是持久化的授权状态。

  迁移时，请安装 `@better-auth/mcp`、`@better-auth/cimd` 以及应用所需的官方版本 2 MCP 客户端或服务器包；添加现在为令牌签名所必需的 `jwt()` 插件；并将原先嵌套在 `oidcConfig` 下的选项移至 `mcp({ ... })` 的扁平选项中。数据库模型有所变化：`oauthApplication` 变为 `oauthClient`，并新增 `oauthRefreshToken` 和 `oauthClientAssertion` 表。请使用 `npx auth migrate` 或 `npx auth generate` 重新生成或迁移架构。

- [#10039](https://github.com/better-auth/better-auth/pull/10039) [`aedcb97`](https://github.com/better-auth/better-auth/commit/aedcb974f055c3514fe0464dc53d71d45a8a1725) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - feat(oauth-provider)!：DPoP 绑定访问令牌（RFC 9449）

  OAuth 提供方集成现在可以签发和验证 DPoP 发送方约束令牌。客户端可在注册时通过 `dpop_bound_access_tokens`、在授权请求中通过 `dpop_jkt`，或通过使用配置了 `dpopBoundAccessTokensRequired` 的资源来请求此类令牌。签发的令牌包含 `cnf.jkt`，返回 `token_type: "DPoP"`，并在刷新令牌轮换、内省和 userinfo 过程中保持绑定。

  资源服务器使用 `verifyAccessTokenRequest` 验证 DPoP 请求；该函数会检查 `Authorization: DPoP` 方案、证明、请求目标、访问令牌哈希和证明重放。MCP 包会在受保护资源元数据中声明支持 DPoP，并验证 DPoP 绑定请求。证明重放会通过数据库支持的验证存储予以拒绝，因此可在多个实例间防止重放。`verifyAccessTokenRequest` 和 `requireMcpAuth` 默认使用该存储；请使用 `createDpopReplayStore(internalAdapter)` 创建一个存储，或传入自定义的 `dpop.replayStore`。此功能需要数据库支持的验证存储：仅使用辅助存储的部署会拒绝 DPoP 请求，而不是跳过重放保护。

  破坏性变更：原始令牌验证器 `verifyAccessToken` 在 `better-auth/oauth2` 和 `oauthProviderResourceClient` 操作中都重命名为 `verifyBearerToken`，并且会拒绝 DPoP 绑定令牌。任何可能接收此类令牌的端点都应使用 `verifyAccessTokenRequest`。资源请求输入类型从 `AccessTokenRequestInput` 重命名为 `ResourceRequestInput`，DPoP 算法选项在所有地方都统一为 `signingAlgorithms`。

  请为 DPoP 令牌绑定字段运行架构迁移：访问令牌和刷新令牌表中的 `confirmation` 列。DPoP 绑定客户端还会新增 `dpopBoundAccessTokens`，资源则会新增 `dpopBoundAccessTokensRequired`。不会新增专用的重放表；证明重放会复用验证存储。

- [#9648](https://github.com/better-auth/better-auth/pull/9648) [`d2a79ba`](https://github.com/better-auth/better-auth/commit/d2a79bae79b88e2b28cb678f5eefd9759239b627) 感谢 [@brentmitchell25](https://github.com/brentmitchell25)！ - OAuth 提供方现在会显式建模受保护资源。使用 `resources` 配置它们，或通过 `oauthResource` 管理 API 创建它们。每个资源都可以定义令牌 TTL、允许的作用域、自定义 JWT 声明和 JWT 签名固定项。

  `validAudiences` 已移除。请将每个现有资源标识符移入 `resources`；使用 `oauthClientResource` 或 Dynamic Client Registration 的 `resources`，将客户端链接到应仅限其访问的资源。

  访问令牌签发现在会对请求的 RFC 8707 `resource` 值应用资源策略。OAuth 提供方会将作用域限制在资源允许列表内，采用已配置的最短 TTL，从自定义声明中剔除保留的 RFC 9068 声明名称，发出 `jti`，并保留重复的 `resource` 表单参数。

  刷新令牌 TTL 现在采用适用的最短有效期。对于每个资源的 `refreshTokenTtl` 长于 `refreshTokenExpiresIn` 的部署，刷新令牌会按提供方默认值过期，而不再采用较长的资源值。

  JWT 签名现在可以遵循每个资源的固定项。`signJWT()` 接受 `signingKeyId` 和 `signingAlgorithm`；JWKS 适配器会公开 `getKeyById()` 和 `getLatestKeyByAlg()`。`jwks` 表新增可空的 `alg` 和 `crv` 列，`keyPairConfigs` 可在一个密钥环中配置多个算法。

  升级后，请运行 `npx auth generate` 并在部署前应用迁移。迁移会新增 `oauthResource`、`oauthClientResource` 和新的 `jwks` 列。若不应用迁移，使用 `signingAlgorithm` 的资源将无法找到匹配的密钥。

  资源服务器应在自身源站发布 RFC 9728 受保护资源元数据。OAuth 提供方提供的挑战辅助函数会指引客户端访问该元数据。

  `@better-auth/mcp` 现在要求显式设置 `resource` 选项。该插件会将此标识符存储为 OAuth 资源，为其发布 RFC 9728 受保护资源元数据，并将签发的访问令牌绑定到该资源。现有的 `mcp({ loginPage, consentPage })` 配置应添加一个受保护的 MCP 资源标识符，例如 `resource: "https://api.example.com/mcp"`。

- [#10145](https://github.com/better-auth/better-auth/pull/10145) [`5838df2`](https://github.com/better-auth/better-auth/commit/5838df2f4146433164ca16ffdba2d196a4f8ff51) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - 对于配置了 `refreshTokenReuseInterval` 的情况，OAuth Provider 现在可以在该时间间隔内为重复的刷新请求重放相同的刷新令牌响应。OAuth Provider 默认仍采用严格的重放处理；设置此选项即可启用重叠时间窗口。

  MCP 插件会为每个已配置客户端将该间隔默认设为 30 秒。重试的刷新请求可以恢复由另一个请求轮换令牌时生成的响应。OAuth Provider 默认仍采用严格处理；在 `mcp()` 中设置 `refreshTokenReuseInterval: 0` 可禁用重叠时间窗口。

### 补丁变更

- [#9131](https://github.com/better-auth/better-auth/pull/9131) [`5142e9c`](https://github.com/better-auth/better-auth/commit/5142e9cec55825eb14da0f14022ae02d3c9dfd45) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！- 动态 `baseURL` 配置现在可在直接服务器 API 调用以及 OAuth 或 MCP 发现中保持一致地解析：
  - 如果无法解析基础 URL，或请求主机违反 `allowedHosts`，则返回清晰的 `APIError`。
  - 在信任转发的主机和协议值之前，先应用 `advanced.trustedProxyHeaders`，并为每次直接调用刷新依赖请求的可信来源、可信提供程序和 Cookie。
  - 仅有标头时，为本地回环开发主机推断 HTTP；同时拒绝缺少可用 URL 和标头数据的类请求对象。
  - 根据当前请求主机生成 OAuth issuer、发现、受保护资源和 JWKS URL。
  - 让 `requireMcpAuth` 使用解析后的 Better Auth URL 作为默认 issuer、resource 和 JWKS URL。主机完全动态的资源服务器可通过显式验证选项使用 `createMcpProtectedRequestHandler`。
  - 保留以 `Headers`、元组数组或记录形式提供的元数据响应标头。

- 已更新依赖项 [[`0cbaf81`](https://github.com/better-auth/better-auth/commit/0cbaf81bed9dec4c56880ee78a532262386e1ec5), [`132e293`](https://github.com/better-auth/better-auth/commit/132e293d7a82db30d7d1a63fb32c28df863204ae), [`267229b`](https://github.com/better-auth/better-auth/commit/267229bd24d5f918ac4c9c7eca7507e8c603e310), [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71), [`cd8313b`](https://github.com/better-auth/better-auth/commit/cd8313ba003a8b3c46b11fefeae9a53305908cc3), [`4fe730a`](https://github.com/better-auth/better-auth/commit/4fe730a9c12f2ff68ca84523817b550adc7b2982), [`6782647`](https://github.com/better-auth/better-auth/commit/6782647d7c2d248246f9ef3980e656725c29ce64), [`e3125e8`](https://github.com/better-auth/better-auth/commit/e3125e872d40cdd6588cbcb65d8ca0d640bae15b), [`508d8d6`](https://github.com/better-auth/better-auth/commit/508d8d6f06488d33a44d11059c873fcb8721d7a1), [`a8200b2`](https://github.com/better-auth/better-auth/commit/a8200b297c4092cb51397a9285ef4d1f024dea75), [`5c6de4e`](https://github.com/better-auth/better-auth/commit/5c6de4ed265e7aa30e7e42a0e493386cf3ad6c96), [`b4b0867`](https://github.com/better-auth/better-auth/commit/b4b086722c2da179f885ad2680e10ed3410ad849), [`c7d2253`](https://github.com/better-auth/better-auth/commit/c7d22539ec4f7322d9625ae2953d397c3863d097), [`335cda7`](https://github.com/better-auth/better-auth/commit/335cda702ef8e2aecad4b26a427f16953e3aabd2), [`e53582c`](https://github.com/better-auth/better-auth/commit/e53582ce55a0ddbca62f52efeb3459523816f222), [`2fd3d58`](https://github.com/better-auth/better-auth/commit/2fd3d5850006d164317d4f53a81ac95f2d1f549a), [`aedcb97`](https://github.com/better-auth/better-auth/commit/aedcb974f055c3514fe0464dc53d71d45a8a1725), [`2196ea6`](https://github.com/better-auth/better-auth/commit/2196ea65e724830d9f1066c6593210579de586b9), [`6f2948e`](https://github.com/better-auth/better-auth/commit/6f2948e87bb5fa14bd2174a91f7143e1eced1b87), [`e0d2b9e`](https://github.com/better-auth/better-auth/commit/e0d2b9eb9b4a515e1b73be71e1e3681faaa9b55f), [`7d1288e`](https://github.com/better-auth/better-auth/commit/7d1288e7c56a2385713cbcc232a376a7fe228be4), [`f68044d`](https://github.com/better-auth/better-auth/commit/f68044dcfbd9fb83763249ed9509cfacbcce47be), [`050ef2d`](https://github.com/better-auth/better-auth/commit/050ef2dfcf22429135b49804de195f945f59f3c1), [`0e1770a`](https://github.com/better-auth/better-auth/commit/0e1770ac7563a27b1daab96d5d571657b3a45f75), [`a796214`](https://github.com/better-auth/better-auth/commit/a7962147b3a759ce6da542300e31f3b5705a63fa), [`d2a79ba`](https://github.com/better-auth/better-auth/commit/d2a79bae79b88e2b28cb678f5eefd9759239b627), [`3e852a2`](https://github.com/better-auth/better-auth/commit/3e852a26500446b2c4ad608933c71b616ceddba5), [`d368217`](https://github.com/better-auth/better-auth/commit/d368217efc1265996460d96c539b2ca669e33d49), [`dd42701`](https://github.com/better-auth/better-auth/commit/dd42701af4b8aa56287c6890a8217a270249571f), [`1e5b808`](https://github.com/better-auth/better-auth/commit/1e5b80847208cf839c9d45363ca19b8eab41c68a), [`801968e`](https://github.com/better-auth/better-auth/commit/801968e354067869318718f4766d7011c0218a86), [`93d3871`](https://github.com/better-auth/better-auth/commit/93d3871bd2f7c2fdd423c4c88a22a50b6333e656), [`0143d69`](https://github.com/better-auth/better-auth/commit/0143d69195870ea6550a40add8618361dbbc3b8f), [`5838df2`](https://github.com/better-auth/better-auth/commit/5838df2f4146433164ca16ffdba2d196a4f8ff51), [`6f9a188`](https://github.com/better-auth/better-auth/commit/6f9a188bbb2665e56be1f1fb566eb1f5f919e1c8), [`f451d1c`](https://github.com/better-auth/better-auth/commit/f451d1c7589ddb4d2995fa54aee9375472ebea33), [`69acb7a`](https://github.com/better-auth/better-auth/commit/69acb7a3db3cd148a9cd1db5063dbdc69909165a), [`5ac6249`](https://github.com/better-auth/better-auth/commit/5ac62493ef7296b4ac89359d257a0a99305ac189), [`6d97c47`](https://github.com/better-auth/better-auth/commit/6d97c4754c80010524b922c39b28a7afd4012457)]：
  - @better-auth/oauth-provider@1.7.0

## 1.7.0-rc.6

### Patch Changes

- 已更新依赖项 [[`801968e`](https://github.com/better-auth/better-auth/commit/801968e354067869318718f4766d7011c0218a86), [`f451d1c`](https://github.com/better-auth/better-auth/commit/f451d1c7589ddb4d2995fa54aee9375472ebea33)]：
  - @better-auth/oauth-provider@1.7.0-rc.6

## 1.7.0-rc.5

### Patch Changes

- 已更新依赖项 [[`6782647`](https://github.com/better-auth/better-auth/commit/6782647d7c2d248246f9ef3980e656725c29ce64), [`a796214`](https://github.com/better-auth/better-auth/commit/a7962147b3a759ce6da542300e31f3b5705a63fa)]：
  - @better-auth/oauth-provider@1.7.0-rc.5

## 1.7.0-rc.4

### Patch Changes

- 已更新依赖项 []：
  - @better-auth/oauth-provider@1.7.0-rc.4

## 1.7.0-rc.3

### Minor Changes

- [#10577](https://github.com/better-auth/better-auth/pull/10577) [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！- OAuth 客户端现在会存储 `applicationType`，并在 OAuth 元数据中将其作为 `application_type` 暴露。身份验证仅由 `tokenEndpointAuthMethod` 决定：`"none"` 为公开客户端，其他所有方法均为机密客户端。旧版 `type` 和 `public` 字段已移除。

  `OAuthClient` 不再具有兜底字符串索引。使用具名交叉类型（例如 `OAuthClient & YourExtensionMetadata`）显式声明模型自定义 wire 扩展；旧版 `type` 和 `public` 字段不再会作为未知附加字段通过类型检查。
  - 动态、管理和用户管理的注册中，省略 `application_type` 时默认值为 `web`。客户端 ID 元数据文档会将省略的值保留为 `null`。
  - Web 重定向要求使用非回环主机上的 HTTPS。原生重定向接受已声明的 HTTPS URL、精确的 HTTP 回环主机或反向域名私用方案。
  - 注册资源选项控制资源链接。`mcp()` 默认会添加其受保护资源，因此符合标准的客户端不再需要 `resources` 扩展。
  - `mcp()` 不再启用未经身份验证的动态客户端注册。将 `mcp()` 与 `cimd()` 组合使用以启用客户端 ID 元数据文档，或显式启用两个 DCR 标志。

  此版本需要数据库迁移。添加 `applicationType` 和可空的 `clientDiscoveryId`；将旧的 `web` 和 `native` 值直接映射，将 `user-agent-based` 映射为 `NULL` 以便手动重新分类，并且绝不要从 `public` 推导该值。仅根据已知的发现来源设置 `clientDiscoveryId`，绝不要通过检查 HTTPS 客户端 ID 来设置。在添加新的复合唯一索引之前，先对现有的 `(clientId, resourceId)` 链接去重，然后删除旧列。使用自定义架构映射的部署必须手动应用此回填。

  机器对机器的作用域权限现在单独存储在可空的 `oauthClient.clientCredentialsScopes` 中。缺失、`NULL` 和空值都会禁止签发 `client_credentials` 令牌。只有管理创建和更新端点会暴露 `client_credentials_scopes`，且分配非空值需要 `clientPrivileges` 批准新的 `configure-client-credentials-scopes` 操作。DCR、CIMD 和用户管理的注册无法分配此字段；CIMD 刷新会保留现有的管理员所有值。移除 `clientCredentialGrantDefaultScopes`，将每个现有客户端回填为 `[]`，将 `[]` 配置为新行的默认值，然后在审计客户端后明确分配所有获批的机器作用域。

- [#10577](https://github.com/better-auth/better-auth/pull/10577) [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！- 遇到作用域限制的 MCP 客户端现在可以准确获知需要申请哪些作用域。缺少受保护作用域时，会返回带有 RFC 6750 `insufficient_scope` `WWW-Authenticate` 挑战的 `403`，其中列出了所有缺失作用域。客户端可以将这些作用域合并到一个授权请求中，而不必针对每个作用域分别打开一次浏览器重定向。
  - 通过 `RequireMcpAuthOptions` 或匹配的 `createMcpProtectedRequestHandler` 验证器选项中的 `requiredScopes` 配置受保护作用域。默认采用精确成员匹配；`isScopeSatisfied` 可定义分层策略。
  - 当某项操作动态确定所需作用域时，使用 `createInsufficientScopeError`。`createResourceServerChallenge` 会将此信号和可识别的令牌失败转换为安全的 RFC 6750 挑战。
  - 仅将 `challengeScopes` 用作未经过身份验证时的挑战提示。

  处理程序生成的响应、普通权限拒绝、配置失败以及无关的抛出值都会保留其原始状态和标识。

### Patch Changes

- 已更新依赖项 [[`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71), [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71), [`5c45abc`](https://github.com/better-auth/better-auth/commit/5c45abcd2094d4a430cc84af6f9719fa0515ad71), [`f68044d`](https://github.com/better-auth/better-auth/commit/f68044dcfbd9fb83763249ed9509cfacbcce47be)]：
  - @better-auth/oauth-provider@1.7.0-rc.3

## 1.7.0-rc.2

### Patch Changes

- 已更新依赖项 [[`69acb7a`](https://github.com/better-auth/better-auth/commit/69acb7a3db3cd148a9cd1db5063dbdc69909165a)]：
  - @better-auth/oauth-provider@1.7.0-rc.2

## 1.7.0-rc.1

### Patch Changes

- 已更新依赖项 []：
  - @better-auth/oauth-provider@1.7.0-rc.1

## 1.7.0-rc.0

### Patch Changes

- 已更新依赖项 []：
  - @better-auth/oauth-provider@1.7.0-rc.0

## 1.7.0-beta.7

### Minor Changes

- [#10145](https://github.com/better-auth/better-auth/pull/10145) [`5838df2`](https://github.com/better-auth/better-auth/commit/5838df2f4146433164ca16ffdba2d196a4f8ff51) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！- OAuth Provider 现在可以在配置的 `refreshTokenReuseInterval` 时间间隔内，为重复的刷新请求重放相同的刷新令牌响应。OAuth Provider 默认仍采用严格的重放处理；设置此选项即可启用重叠窗口。

  对于所有已配置客户端，MCP 插件默认将该间隔设为 30 秒。重试的刷新请求可以恢复由另一个请求轮换令牌时生成的响应。OAuth Provider 默认仍采用严格处理；在 `mcp()` 上设置 `refreshTokenReuseInterval: 0` 即可禁用重叠窗口。

### Patch Changes

- 已更新依赖项 [[`5838df2`](https://github.com/better-auth/better-auth/commit/5838df2f4146433164ca16ffdba2d196a4f8ff51)]：
  - @better-auth/oauth-provider@1.7.0-beta.10

## 1.7.0-beta.6

### Minor Changes

- [#9992](https://github.com/better-auth/better-auth/pull/9992) [`e53582c`](https://github.com/better-auth/better-auth/commit/e53582ce55a0ddbca62f52efeb3459523816f222) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - MCP 插件从 `better-auth` 中移出，成为独立的软件包 `@better-auth/mcp`，并基于 `@better-auth/oauth-provider` 构建。从 `@better-auth/mcp` 导入服务器插件及其辅助工具，从 `@better-auth/mcp/client` 和 `@better-auth/mcp/client/adapters` 导入远程客户端和适配器（此前分别从 `better-auth/plugins` 和 `better-auth/plugins/mcp/client` 导入）。OAuth 端点从 `/mcp/*` 移至 `/oauth2/*`，发现端点位于 `/.well-known/oauth-authorization-server`，受保护资源元数据位于 `/.well-known/oauth-protected-resource`。基于发现机制的 MCP 客户端会自行获取新的位置。

  路由辅助工具重命名为 `requireMcpAuth`（原为 `withMcpAuth`），远程客户端重命名为 `createMcpResourceClient`（原为 `createMcpAuthClient`）。`requireMcpAuth` 会根据已发布的 JWKS 验证 bearer token，并将经过验证的 JWT 声明传递给你的处理程序。

  迁移时，请安装 `@better-auth/mcp`，添加 `jwt()` 插件（现在签发令牌时必需），并将原先嵌套在 `oidcConfig` 下的选项移至 `mcp({ ... })` 的扁平选项中。数据库模型也有变化：`oauthApplication` 变为 `oauthClient`，并新增 `oauthRefreshToken` 和 `oauthClientAssertion` 表。使用 `npx auth migrate` 或 `npx auth generate` 重新生成或迁移 schema。

- [#10039](https://github.com/better-auth/better-auth/pull/10039) [`aedcb97`](https://github.com/better-auth/better-auth/commit/aedcb974f055c3514fe0464dc53d71d45a8a1725) 感谢 [@gustavovalverde](https://github.com/gustavovalverde)！ - feat(oauth-provider)!：DPoP 绑定的访问令牌（RFC 9449）

  OAuth 提供程序集成可以签发和验证 DPoP 发送方约束令牌。客户端可在注册时通过 `dpop_bound_access_tokens`、在授权请求中通过 `dpop_jkt`，或通过指定配置了 `dpopBoundAccessTokensRequired` 的资源来请求此类令牌。签发的令牌包含 `cnf.jkt`，返回 `token_type: "DPoP"`，并在刷新令牌轮换、内省和用户信息流程中保持绑定。

  资源服务器使用 `verifyAccessTokenRequest` 验证 DPoP 请求。该函数会检查 `Authorization: DPoP` 方案、证明、请求目标、访问令牌哈希和证明重放。MCP 软件包会在受保护资源元数据中声明支持 DPoP，并验证绑定了 DPoP 的请求。通过数据库支持的验证存储拒绝证明重放，因此可在多个实例间防止重放。`verifyAccessTokenRequest` 和 `requireMcpAuth` 默认使用该存储；使用 `createDpopReplayStore(internalAdapter)` 创建一个存储，或传入自定义的 `dpop.replayStore`。此功能需要数据库支持的验证存储：仅使用辅助存储的部署会拒绝 DPoP 请求，而不会跳过重放保护。

  破坏性变更：原始令牌验证器 `verifyAccessToken` 重命名为 `verifyBearerToken`，在 `better-auth/oauth2` 和 `oauthProviderResourceClient` 操作中均如此；该验证器会拒绝绑定了 DPoP 的令牌。对于任何可能收到此类令牌的端点，请使用 `verifyAccessTokenRequest`。资源请求输入类型从 `AccessTokenRequestInput` 重命名为 `ResourceRequestInput`，且 DPoP 算法选项在所有位置均为 `signingAlgorithms`。

  请执行 schema 迁移，以添加 DPoP 令牌绑定字段：访问令牌表和刷新令牌表中的 `confirmation` 列。绑定了 DPoP 的客户端还会新增 `dpopBoundAccessTokens`，资源则会新增 `dpopBoundAccessTokensRequired`。不会新增专用的重放表；证明重放会复用验证存储。

- [#9648](https://github.com/better-auth/better-auth/pull/9648) [`d2a79ba`](https://github.com/better-auth/better-auth/commit/d2a79bae79b88e2b28cb678f5eefd9759239b627) 感谢 [@brentmitchell25](https://github.com/brentmitchell25)！ - OAuth 提供程序现在会显式建模受保护资源。可使用 `resources` 配置资源，或通过 `oauthResource` 管理 API 创建资源。每个资源均可定义令牌 TTL、允许的范围、自定义 JWT 声明和 JWT 签名固定值。

  `validAudiences` 已移除。请将现有的每个资源标识符移入 `resources`；通过 `oauthClientResource` 或动态客户端注册中的 `resources`，将客户端关联到应受特定资源限制的资源。

  现在，访问令牌签发会对请求的 RFC 8707 `resource` 值应用资源策略。OAuth 提供程序会将范围缩小至资源允许列表，使用配置的最短 TTL，从自定义声明中剔除 RFC 9068 保留的声明名称，发出 `jti`，并保留重复的 `resource` 表单参数。

  刷新令牌 TTL 现在采用最短的适用期限。对于按资源设置的 `refreshTokenTtl` 长于 `refreshTokenExpiresIn` 的部署，刷新令牌将按提供程序默认值过期，而不会采用较长的资源值。

  JWT 签名现在可以遵循按资源设置的固定值。`signJWT()` 接受 `signingKeyId` 和 `signingAlgorithm`；JWKS 适配器会公开 `getKeyById()` 和 `getLatestKeyByAlg()`。`jwks` 表新增可空的 `alg` 和 `crv` 列，`keyPairConfigs` 可以在一个密钥环中配置多个算法。

  升级后，请运行 `npx @better-auth/cli generate` 并在部署前应用迁移。该迁移会新增 `oauthResource`、`oauthClientResource` 和新的 `jwks` 列。如果不应用迁移，使用 `signingAlgorithm` 的资源将无法找到匹配的密钥。

  资源服务器应在自身源站发布 RFC 9728 受保护资源元数据。OAuth 提供程序提供的质询辅助工具会引导客户端访问这些元数据。

  `@better-auth/mcp` 现在要求显式设置 `resource` 选项。该插件会将此标识符存储为 OAuth 资源，为其发布 RFC 9728 受保护资源元数据，并将签发的访问令牌绑定到该资源。现有的 `mcp({ loginPage, consentPage })` 配置应添加受保护的 MCP 资源标识符，例如 `resource: "https://api.example.com/mcp"`。

### 修补程序变更

- 已更新依赖项 [[`b36c38f`](https://github.com/better-auth/better-auth/commit/b36c38f9842d3416689340552989449a32007819), [`73541c1`](https://github.com/better-auth/better-auth/commit/73541c119041113b1909fe244ff4b8210618b5b5), [`bf39cbf`](https://github.com/better-auth/better-auth/commit/bf39cbf13f3b934f728cde72b1e7ebdc4c85f641), [`e53582c`](https://github.com/better-auth/better-auth/commit/e53582ce55a0ddbca62f52efeb3459523816f222), [`2fd3d58`](https://github.com/better-auth/better-auth/commit/2fd3d5850006d164317d4f53a81ac95f2d1f549a), [`aedcb97`](https://github.com/better-auth/better-auth/commit/aedcb974f055c3514fe0464dc53d71d45a8a1725), [`2196ea6`](https://github.com/better-auth/better-auth/commit/2196ea65e724830d9f1066c6593210579de586b9), [`050ef2d`](https://github.com/better-auth/better-auth/commit/050ef2dfcf22429135b49804de195f945f59f3c1), [`d2a79ba`](https://github.com/better-auth/better-auth/commit/d2a79bae79b88e2b28cb678f5eefd9759239b627), [`34558bc`](https://github.com/better-auth/better-auth/commit/34558bc52b0e043021a1072f78de5f5439ae1734), [`0143d69`](https://github.com/better-auth/better-auth/commit/0143d69195870ea6550a40add8618361dbbc3b8f), [`652fa53`](https://github.com/better-auth/better-auth/commit/652fa53e4912837fe234651e7c7705fb35abe188), [`6fe9faa`](https://github.com/better-auth/better-auth/commit/6fe9faab65eb640dbe9bb762954a068586e8661c), [`ad35ead`](https://github.com/better-auth/better-auth/commit/ad35eadd130162565a1b93c27f3a66910dca0b0e), [`6d97c47`](https://github.com/better-auth/better-auth/commit/6d97c4754c80010524b922c39b28a7afd4012457)]：
  - better-auth@1.7.0-beta.6
  - @better-auth/oauth-provider@1.7.0-beta.6
  - @better-auth/core@1.7.0-beta.6

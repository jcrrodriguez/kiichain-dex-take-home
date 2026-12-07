# . 

**K I I  ·  T E C H** 

KIICHAIN FE - TAKE-HOME TEST 

## **KIICHAIN FE - TAKE-HOME TEST** 

## **Estimated time: ~2 to 4 hours** 

## **Overview** 

KiiChain is building a lightweight token tracker for users of its EVM exchange. You've been asked to build a small SPA where users can browse live token rates and manage a personal watchlist tied to their wallet. 

## **What we're evaluating** 

|**AREA**|**WHAT WE ARE LOOKING FOR**|
|---|---|
|**Tech**|Clean code and architecture, error handling, performance|
|**UX and UI**|Accessibility, Visual hierarchy, Ease of use, intuitiveness, visual clutter minimization|



## **Screens** 

## **MARKET** 

A page listing all available tokens and their current USD rates, fetched from: 

GET https://rates.pay.kiichain.io/rates 

Rates must refresh automatically every 30 seconds. Show a visible timestamp indicating when rates were last updated. From this page, users can add or remove any token from their watchlist. 

## **TOKEN DETAIL** 

A dedicated page for a single token showing its current rate and watchlist status. Users can add or remove the token from their watchlist here. 

## **WATCHLIST** 

A page showing the user's saved tokens and their current rates. This page is only accessible when a wallet is connected. Unconnected users should see a clear prompt to connect. The watchlist is personal to each wallet address; connecting a different wallet shows a different watchlist. 

## **Functional Requirements** 

- Rates refresh automatically every 30 seconds with a visible last-updated timestamp 

- 

- Show a loading state while rates are being fetched or refreshed 

- Users can add/remove tokens from their watchlist from both the Market and Token Detail pages 

- The Watchlist page requires a connected wallet. 

- The watchlist is persisted per wallet address (e.g., localStorage) 

- Wallet connection must use **wagmi** . 

Kii Technology 

**2 / 3** 

**K I I  ·  T E C H** 

KIICHAIN FE - TAKE-HOME TEST 

## **Tech Stack (hard requirements)** 

- TypeScript 6 

- 

- React 19 

- SPA only. No server-side rendering 

- TailwindCSS 

- wagmi for wallet connection 

You are free to choose any routing library, data-fetching library, UI component library, bundler, or metaframework. No backend is required. 

## **Design Deliverables** 

In addition to the working app, please include in your repo: 

1. **A DESIGN.md** (a page or so) covering: 

   - What design decisions you made and why 

   - What you would change or add with more time 

   - Any references, inspirations, or design systems you used 

If you used Figma, Excalidraw, or any other tool to sketch before coding, include those too — even rough sketches. 

## **Submission** 

- Host your project on a **public GitHub repository** 

- 

- If possible, deploy it to a public URL (e.g., Vercel, Netlify) and include the link in your README 

- Include a README.md with instructions to run it locally 

If you have any questions or need clarification during the process, feel free to contact us. 

Kii Technology 

**3 / 3** 


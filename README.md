# TikTok Shop Brazil 2027 Fee & SFP Profit Calculator (TypeScript)

Zero-dependency TypeScript/JavaScript helper and reference formulas for **TikTok Shop Brazil (2027)** standard platform fees, the **R$50 pricing cliff**, and the **R$50 per-item SFP (Shipping Fee Program) service fee ceiling**.

- **Free Interactive Web Calculator (PT-BR / EN / 中文, no login)**: [ailingtu.com/pt/tools/tiktok-shop-profit-calculator](https://ailingtu.com/pt/tools/tiktok-shop-profit-calculator)
- **Complete 2027 Pricing Trap Guide**: [Português (Brasil)](https://ailingtu.com/pt/guides/tiktok-shop-brazil-2027-fees-and-pricing-trap) | [English](https://ailingtu.com/en/guides/tiktok-shop-brazil-2027-fees-and-pricing-trap)
- **n8n TikTok Shop Automation Workflows**: [JanineZheng/n8n-tiktok-shop-workflows](https://github.com/JanineZheng/n8n-tiktok-shop-workflows)
- **OpenAPI 3.1 Multi-Account Publishing Docs**: [ailingtu.com/en/openapi](https://ailingtu.com/en/openapi)

---

## Official Standard Fee Rules (Brazil)

| Selling Price (BRL) | Commission Rate | Per-Item Fixed Fee | SFP Service Fee |
| :--- | :--- | :--- | :--- |
| **Below R$50.00** | **10%** | **R$4.00 / item** | 6% (capped at R$50/item) |
| **R$50.00 and above** | **6%** | **R$6.00 / item** | 6% (capped at R$50/item) |

> Always reconcile actual settlement rates against your live TikTok Shop Brazil seller billing statement to account for any new-seller or category promotions.

### Worked Examples

| SKU Price (BRL) | Platform Fee Formula | Total Platform Fee | SFP (6%, cap R$50) | Key Insight |
| :--- | :--- | :--- | :--- | :--- |
| **R$49.90** | 10% + R$4.00 | R$8.99 (18.0%) | R$2.99 | Caught in the 10% tier just R$0.10 below R$50 |
| **R$54.90** | 6% + R$6.00 | R$9.29 (16.9%) | R$3.29 | +R$5.00 revenue costs only +R$0.30 platform fee |
| **R$89.90** | 6% + R$6.00 | R$11.39 (12.7%) | R$5.39 | Omitting R$6 fixed fee inflates margin from **15.8%** to 22.4% |
| **R$1,000.00** | 6% + R$6.00 | R$66.00 (6.6%) | **R$50.00 (capped)** | Effective SFP drops from 6.0% to **5.0%** |

---

## TypeScript / n8n Code Node Snippet

```ts
export interface BrazilFeeInput {
  sellingPrice: number;
  productCost: number;
  sellerPaidShipping: number;
  affiliateCommissionPct: number;
  paymentFeePct: number;
  adCostPerOrder: number;
  enrolledInSfp?: boolean;
}

export function evaluateBrazilTikTokShopMargin(input: BrazilFeeInput) {
  const below50 = input.sellingPrice < 50;
  const commissionPct = below50 ? 10 : 6;
  const fixedPlatformFee = below50 ? 4 : 6;
  const totalPlatformFee = input.sellingPrice * (commissionPct / 100) + fixedPlatformFee;
  const sfpFee = input.enrolledInSfp === false ? 0 : Math.min(input.sellingPrice * 0.06, 50);
  const affiliateFee = input.sellingPrice * (input.affiliateCommissionPct / 100);
  const paymentFee = input.sellingPrice * (input.paymentFeePct / 100);

  const totalCost =
    input.productCost +
    input.sellerPaidShipping +
    totalPlatformFee +
    sfpFee +
    affiliateFee +
    paymentFee +
    input.adCostPerOrder;

  const netProfit = Number((input.sellingPrice - totalCost).toFixed(2));
  const netMarginPct = Number(((netProfit / input.sellingPrice) * 100).toFixed(1));

  return {
    commissionPct,
    fixedPlatformFee,
    totalPlatformFee: Number(totalPlatformFee.toFixed(2)),
    sfpFee: Number(sfpFee.toFixed(2)),
    netProfit,
    netMarginPct,
    status: netMarginPct >= 20 ? "healthy" : netMarginPct >= 10 ? "tight" : "loss_risk",
  };
}
```

---

## Maintained by LINGTU AI
- Official multi-account TikTok Shop bulk video & 1–15 photo carousel publishing across 22 markets (US, Brazil, UK, EU, SEA): [https://ailingtu.com](https://ailingtu.com)
- Free TikTok Shop Toolkit Hub: [https://ailingtu.com/pt/free-tools](https://ailingtu.com/pt/free-tools)

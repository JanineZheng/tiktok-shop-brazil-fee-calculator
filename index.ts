/**
 * TikTok Shop Brazil 2027 Standard Fee & SFP Margin Calculator
 * Free interactive web calculator: https://ailingtu.com/pt/tools/tiktok-shop-profit-calculator
 * Full 2027 fee cliff guide:       https://ailingtu.com/pt/guides/tiktok-shop-brazil-2027-fees-and-pricing-trap
 */

export interface BrazilFeeInput {
  /** Selling price in BRL (e.g. 89.9) */
  sellingPrice: number;
  /** Product cost / COGS in BRL */
  productCost: number;
  /** Seller-borne fulfillment / shipping cost in BRL (do not double-count buyer shipping or SFP) */
  sellerPaidShipping: number;
  /** Affiliate commission percentage (e.g. 12 for 12%) */
  affiliateCommissionPct: number;
  /** Payment / FX fee percentage (e.g. 3.5 for 3.5%) */
  paymentFeePct: number;
  /** Blended ad / sample cost per order in BRL */
  adCostPerOrder: number;
  /** Monthly order volume for monthly profit projection (default 400) */
  monthlyOrders?: number;
  /** Whether enrolled in TikTok Shop Brazil SFP (6%, capped at R$50/item; default true) */
  enrolledInSfp?: boolean;
}

export interface BrazilFeeResult {
  commissionPct: number;
  fixedPlatformFee: number;
  percentagePlatformFee: number;
  totalPlatformFee: number;
  sfpFee: number;
  affiliateFee: number;
  paymentFee: number;
  totalCostPerOrder: number;
  netProfit: number;
  netMarginPct: number;
  monthlyNetProfit: number;
  breakEvenRoas: number | null;
  status: "healthy" | "tight" | "loss_risk";
}

export function resolveBrazilStandardFees(sellingPrice: number, enrolledInSfp = true) {
  const below50 = sellingPrice < 50;
  const commissionPct = below50 ? 10 : 6;
  const fixedPlatformFee = below50 ? 4 : 6;
  const sfpFee = enrolledInSfp ? Math.min(sellingPrice * 0.06, 50) : 0;
  return { commissionPct, fixedPlatformFee, sfpFee };
}

export function evaluateBrazilTikTokShopMargin(input: BrazilFeeInput): BrazilFeeResult {
  const { commissionPct, fixedPlatformFee, sfpFee } = resolveBrazilStandardFees(
    input.sellingPrice,
    input.enrolledInSfp !== false
  );

  const percentagePlatformFee = input.sellingPrice * (commissionPct / 100);
  const totalPlatformFee = percentagePlatformFee + fixedPlatformFee;
  const affiliateFee = input.sellingPrice * (input.affiliateCommissionPct / 100);
  const paymentFee = input.sellingPrice * (input.paymentFeePct / 100);

  const totalCostBeforeAds =
    input.productCost +
    input.sellerPaidShipping +
    totalPlatformFee +
    sfpFee +
    affiliateFee +
    paymentFee;

  const totalCostPerOrder = totalCostBeforeAds + input.adCostPerOrder;
  const netProfit = Number((input.sellingPrice - totalCostPerOrder).toFixed(2));
  const netMarginPct =
    input.sellingPrice > 0 ? Number(((netProfit / input.sellingPrice) * 100).toFixed(1)) : 0;
  const monthlyNetProfit = Number((netProfit * (input.monthlyOrders ?? 400)).toFixed(2));
  const contributionMargin = input.sellingPrice - totalCostBeforeAds;
  const breakEvenRoas =
    contributionMargin > 0 ? Number((input.sellingPrice / contributionMargin).toFixed(2)) : null;

  const status = netMarginPct >= 20 ? "healthy" : netMarginPct >= 10 ? "tight" : "loss_risk";

  return {
    commissionPct,
    fixedPlatformFee,
    percentagePlatformFee: Number(percentagePlatformFee.toFixed(2)),
    totalPlatformFee: Number(totalPlatformFee.toFixed(2)),
    sfpFee: Number(sfpFee.toFixed(2)),
    affiliateFee: Number(affiliateFee.toFixed(2)),
    paymentFee: Number(paymentFee.toFixed(2)),
    totalCostPerOrder: Number(totalCostPerOrder.toFixed(2)),
    netProfit,
    netMarginPct,
    monthlyNetProfit,
    breakEvenRoas,
    status,
  };
}

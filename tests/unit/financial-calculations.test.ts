import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateServiceOrderFinancials,
  getPartnerBalance,
  getPartnerEntrySignedAmount,
  getServiceOrderReceivableDebt,
  summarizePartnerLedgerEntries,
  summarizeServiceOrderFinancials,
} from "../../lib/financial-calculations";
import { calculatePartnerPurchaseAmounts } from "../../lib/partner-discounts";

test("calculates service-order receivables from one shared formula", () => {
  assert.deepEqual(
    calculateServiceOrderFinancials({
      discountAmount: 100_000,
      paidAmount: 400_000,
      priceStatus: "CONFIRMED",
      quotedPrice: 1_000_000,
    }),
    {
      debt: 500_000,
      discount: 100_000,
      overpaid: 0,
      paid: 400_000,
      payable: 900_000,
      quoted: 1_000_000,
    }
  );

  assert.equal(getServiceOrderReceivableDebt({
    paidAmount: 500_000,
    priceStatus: "LEGACY_MISSING",
    quotedPrice: null,
  }), 0);
});

test("summarizes service orders without counting unconfirmed debt", () => {
  const summary = summarizeServiceOrderFinancials([
    { discountAmount: 0, paidAmount: 700_000, priceStatus: "CONFIRMED", quotedPrice: 1_000_000 },
    { discountAmount: 0, paidAmount: 300_000, priceStatus: "LEGACY_MISSING", quotedPrice: null },
  ]);

  assert.equal(summary.quoted, 1_000_000);
  assert.equal(summary.payable, 1_000_000);
  assert.equal(summary.paid, 1_000_000);
  assert.equal(summary.debt, 300_000);
  assert.equal(summary.debtOrders, 1);
});

test("calculates partner ledger balances from signed business meaning", () => {
  const entries = [
    { amount: 20_230_000, countsInDebt: true, entryType: "OPENING_BALANCE" },
    { amount: 7_490_000, countsInDebt: true, entryType: "PURCHASE" },
    { amount: 45_000_000, countsInDebt: false, entryType: "PAYMENT" },
    { amount: 15_000_000, countsInDebt: true, entryType: "PAYMENT" },
    { amount: 1_500_000, countsInDebt: false, entryType: "RETURN" },
  ];

  assert.equal(getPartnerEntrySignedAmount(entries[2]), 0);
  assert.equal(getPartnerBalance(entries), 12_720_000);

  const summary = summarizePartnerLedgerEntries(entries);
  assert.equal(summary.openingBalance, 20_230_000);
  assert.equal(summary.purchased, 7_490_000);
  assert.equal(summary.paid, 60_000_000);
  assert.equal(summary.referenceOnly, 46_500_000);
  assert.equal(summary.countedPaid, 15_000_000);
});

test("keeps partner discounts after payments and later purchases", () => {
  const discountedPurchases = [
    calculatePartnerPurchaseAmounts(2, 60_000, 15).netAmount,
    calculatePartnerPurchaseAmounts(2, 50_000, 15).netAmount,
    calculatePartnerPurchaseAmounts(5, 55_000, 15).netAmount,
  ];
  const entries = [
    { amount: 11_000_000, countsInDebt: true, entryType: "OPENING_BALANCE" },
    ...discountedPurchases.map((amount) => ({ amount, countsInDebt: true, entryType: "PURCHASE" })),
    { amount: 840_000, countsInDebt: true, entryType: "PURCHASE" },
    { amount: 1_260_000, countsInDebt: true, entryType: "PAYMENT" },
    { amount: 20_000, countsInDebt: true, entryType: "PURCHASE" },
  ];

  assert.deepEqual(discountedPurchases, [102_000, 85_000, 233_750]);
  assert.equal(getPartnerBalance(entries), 11_020_750);
});

test("sanitizes non-finite partner amounts, avoids -0, and fails closed on unknown entry types", () => {
  const entries = [
    { amount: Number.NaN, countsInDebt: true, entryType: "PURCHASE" },
    { amount: Number.POSITIVE_INFINITY, countsInDebt: true, entryType: "PAYMENT" },
    { amount: Number.NEGATIVE_INFINITY, countsInDebt: true, entryType: "ADJUSTMENT" },
    { amount: 0, countsInDebt: true, entryType: "PAYMENT" },
    { amount: 300_000, countsInDebt: true, entryType: "LEGACY_UNKNOWN" },
    { amount: 250_000, countsInDebt: true, entryType: "PURCHASE" },
  ];

  assert.equal(Object.is(getPartnerEntrySignedAmount(entries[3]), 0), true);
  assert.equal(getPartnerEntrySignedAmount(entries[4]), 0);
  assert.equal(getPartnerBalance(entries), 250_000);

  const summary = summarizePartnerLedgerEntries(entries);
  for (const value of Object.values(summary)) {
    assert.equal(Number.isFinite(value), true);
  }
  assert.equal(summary.countedPurchased, 250_000);
  assert.equal(summary.increase - summary.decrease, 250_000);
});

test("holds partner accounting identities across 500 randomized ledgers (property test)", () => {
  let seed = 20261205;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const types = ["OPENING_BALANCE", "PURCHASE", "PAYMENT", "RETURN", "ADJUSTMENT", "UNKNOWN"];
  const edgeAmounts = [0, -0, -1, 1, -500_000, 500_000, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY];

  for (let i = 0; i < 500; i += 1) {
    const length = 1 + Math.floor(nextRand() * 12);
    const entries = Array.from({ length }, () => ({
      amount:
        nextRand() < 0.3
          ? edgeAmounts[Math.floor(nextRand() * edgeAmounts.length)]
          : Math.round((nextRand() - 0.5) * 10_000_000),
      countsInDebt: nextRand() < 0.8,
      entryType: types[Math.floor(nextRand() * types.length)],
    }));

    const balance = getPartnerBalance(entries);
    const summary = summarizePartnerLedgerEntries(entries);
    const derived =
      summary.countedOpeningBalance
      + summary.countedPurchased
      + summary.countedAdjusted
      - summary.countedPaid
      - summary.countedReturned;

    assert.equal(Number.isFinite(balance), true);
    assert.equal(balance, derived);
    assert.equal(balance, summary.increase - summary.decrease);
    assert.ok(summary.referenceOnly >= 0);
  }
});

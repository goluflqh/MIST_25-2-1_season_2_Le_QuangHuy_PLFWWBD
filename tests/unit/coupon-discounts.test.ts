import assert from "node:assert/strict";
import test from "node:test";
import { calculateCouponDiscount, getPayableAmount, getRemainingAmount } from "../../lib/coupon-discounts";

test("keeps service-order payable and remaining amounts non-negative", () => {
  assert.equal(getPayableAmount(1_000_000, 1_200_000), 0);
  assert.equal(getRemainingAmount(1_000_000, 200_000, -500_000), 800_000);
  assert.equal(getRemainingAmount(1_000_000, 200_000, Number.NaN), 800_000);
});

test("parses coupon discounts without flipping negative strings or concatenating unrelated numbers", () => {
  assert.equal(calculateCouponDiscount("-50000", 500_000), 0);
  assert.equal(calculateCouponDiscount("-15%", 500_000), 0);
  assert.equal(calculateCouponDiscount("Giảm 50.000đ đơn từ 500.000đ", 500_000), 50_000);
  assert.equal(calculateCouponDiscount("Giảm 50k đơn từ 500k", 500_000), 50_000);
  assert.equal(calculateCouponDiscount("15,5%", 200_000), 31_000);
  assert.equal(calculateCouponDiscount("50.000đ", Number.NaN), 0);
});

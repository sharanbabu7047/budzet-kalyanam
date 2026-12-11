"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Coffee,
  Package,
  ShoppingCart,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { formatInr, getLeadGreeting, useCart } from "@/components/cart-provider";
import { addOns, MAX_GUESTS } from "@/lib/site-data";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    leadSession,
    bookingId,
    guestCount,
    setGuestCount,
    occasion,
    selectedDate,
    activePackageSummary,
    removePackageFromCart,
    menuSelection,
    setMenuSelection,
    breakfastChoice,
    setBreakfastChoice,
    menuOptionSelections,
    setMenuOptionSelection,
    resolvedCartAddOns,
    getAddOnQty,
    setAddOnQty,
    removeAddOnFromCart,
    subtotalBeforeGst,
    gstAmount,
    grandTotalWithGst,
    cartItemCount,
  } = useCart();

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex justify-end bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label="Booking Cart Drawer"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl border-l border-gold/30"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gold/25 bg-forest px-6 py-4 text-ivory">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="size-5 text-gold-soft" />
            <div>
              <h2 className="font-display text-xl font-bold">Your Booking Cart</h2>
              <p className="text-xs text-ivory/75">
                {cartItemCount} {cartItemCount === 1 ? "item" : "items"} selected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="grid size-9 place-items-center rounded-full border border-gold/30 text-ivory hover:bg-white/10"
            aria-label="Close cart"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Login, Booking ID & Date Status */}
          {bookingId && (
            <div className="flex items-center justify-between rounded-2xl border border-gold/40 bg-forest px-4 py-3 text-xs text-ivory">
              <span className="font-semibold text-gold-soft uppercase tracking-wider">
                Booking / Login ID
              </span>
              <span className="font-mono text-sm font-bold text-white">
                {bookingId}
              </span>
            </div>
          )}

          <div className="rounded-2xl border border-gold/25 bg-cream/60 p-4 text-xs space-y-2">
            {leadSession?.otpVerified ? (
              <div className="space-y-1 text-forest">
                <p className="font-bold">
                  {getLeadGreeting(leadSession)} ({leadSession.loginId})
                </p>
                <p className="text-muted">Occasion: {occasion}</p>
                {selectedDate ? (
                  <p className="flex items-center gap-1.5 font-semibold text-green-700">
                    <Calendar className="size-3.5" />
                    Date: {selectedDate}
                  </p>
                ) : (
                  <p className="text-amber-700 font-medium">
                    Please check &amp; select an available date after Gallery.
                  </p>
                )}
              </div>
            ) : (
              <p className="font-medium text-muted">
                Complete login in the Availability section to lock your event date.
              </p>
            )}
            <div className="flex items-center justify-between border-t border-gold/15 pt-2">
              <label htmlFor="drawer-guests" className="font-semibold text-forest">
                Event Guest Count (Max {MAX_GUESTS}):
              </label>
              <input
                id="drawer-guests"
                type="number"
                min={1}
                max={MAX_GUESTS}
                value={guestCount}
                onChange={(e) =>
                  setGuestCount(Number.parseInt(e.target.value, 10) || 1)
                }
                className="w-20 rounded-lg border border-gold/30 bg-white px-2 py-1 text-right font-bold text-forest focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {cartItemCount === 0 ? (
            <div className="rounded-2xl border border-dashed border-gold/40 bg-white p-8 text-center">
              <ShoppingCart className="mx-auto size-10 text-gold-deep/60" />
              <p className="mt-3 font-display text-xl font-semibold text-forest">
                Your cart is empty
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Browse Packages, Add-Ons (Food Menu &amp; Venue Service), or Food Menus &amp; Breakfast Varieties to add items directly.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Package */}
              {activePackageSummary && (
                <div className="rounded-2xl border border-gold/30 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <Package className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <div>
                        <p className="text-sm font-bold text-forest">
                          {activePackageSummary.shortTitle}
                        </p>
                        <p className="text-xs text-muted">{activePackageSummary.timing}</p>
                        <p className="mt-1 text-sm font-bold text-gold-deep">
                          {formatInr(activePackageSummary.basePrice)} + GST
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removePackageFromCart}
                      className="text-muted hover:text-maroon"
                      aria-label="Remove package"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Meal Plan */}
              {menuSelection && (
                <div className="rounded-2xl border border-gold/25 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <UtensilsCrossed className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <div>
                        <p className="text-sm font-bold text-forest">{menuSelection}</p>
                        <p className="text-xs text-green-700 font-medium">
                          Included with package (300 members)
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuSelection(null)}
                      className="text-muted hover:text-maroon"
                      aria-label="Remove meal plan"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Breakfast Variety Selection */}
              {breakfastChoice && (
                <div className="rounded-2xl border border-gold/25 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <Coffee className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <div>
                        <p className="text-sm font-bold text-forest">
                          Breakfast Variety: {breakfastChoice.option}
                        </p>
                        <p className="text-xs text-muted">
                          {breakfastChoice.category} + Sambar &amp; Chutneys (Included)
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBreakfastChoice(null)}
                      className="text-muted hover:text-maroon"
                      aria-label="Remove breakfast choice"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Custom Menu Dish Choices (OR Options) */}
              {Object.entries(menuOptionSelections).map(([itemKey, chosen]) => (
                <div
                  key={itemKey}
                  className="rounded-2xl border border-gold/25 bg-white p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        {itemKey}
                      </p>
                      <p className="text-sm font-bold text-forest">
                        Selected: {chosen}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuOptionSelection(itemKey, null)}
                      className="text-muted hover:text-maroon"
                      aria-label={`Remove ${itemKey}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add-Ons */}
              {resolvedCartAddOns.map((addon) => {
                const rawItem = addOns.find((a) => a.id === addon.id);
                const editable =
                  rawItem &&
                  (rawItem.pricingType === "fixed-per-person" ||
                    rawItem.pricingType === "fixed-per-unit" ||
                    rawItem.pricingType === "fixed-per-driver");

                return (
                  <div
                    key={addon.id}
                    className="rounded-2xl border border-gold/25 bg-white p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-forest">{addon.title}</p>
                        <p className="text-xs text-muted">{addon.priceLabel}</p>
                        <p className="mt-1 text-sm font-bold text-gold-deep">
                          {addon.baseAmount > 0
                            ? `${formatInr(addon.baseAmount)} + GST`
                            : addon.priceLabel === "Price TBA" ||
                                addon.priceLabel.includes("Unit")
                              ? addon.priceLabel
                              : "On Request"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddOnFromCart(addon.id)}
                        className="text-muted hover:text-maroon"
                        aria-label={`Remove ${addon.title}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    {editable && rawItem && (
                      <div className="flex items-center justify-between border-t border-gold/15 pt-2 text-xs">
                        <span className="text-muted font-medium">Item Qty / Guests:</span>
                        <input
                          type="number"
                          min={1}
                          max={
                            rawItem.pricingType === "fixed-per-driver"
                              ? 50
                              : rawItem.pricingType === "fixed-per-unit"
                                ? 5000
                                : MAX_GUESTS
                          }
                          value={getAddOnQty(rawItem)}
                          onChange={(e) =>
                            setAddOnQty(
                              rawItem.id,
                              Number.parseInt(e.target.value, 10) || 1,
                            )
                          }
                          aria-label={`Quantity for ${rawItem.title}`}
                          className="w-20 rounded-lg border border-gold/30 bg-ivory px-2 py-1 text-right font-bold text-forest"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        <div className="border-t border-gold/25 bg-white p-5 space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal (Before GST)</span>
              <span className="font-semibold text-forest">{formatInr(subtotalBeforeGst)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>GST (18%)</span>
              <span className="font-semibold text-forest">{formatInr(gstAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-gold/15 pt-2 text-base font-bold text-forest">
              <span>Total (Incl. GST)</span>
              <span className="text-gold-deep">{formatInr(grandTotalWithGst)}</span>
            </div>
          </div>

          <Link
            href="/book"
            onClick={() => setCartOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold tracking-wider text-forest-deep uppercase shadow-md transition hover:bg-gold-soft"
          >
            Proceed to Checkout Summary
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

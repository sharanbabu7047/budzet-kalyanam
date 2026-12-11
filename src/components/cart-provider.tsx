"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  AcOption,
  BookingAddOnItem,
  ScheduleSlotId,
  SlotAvailabilityStatus,
} from "@/lib/bookings-store";
import type { PublicLeadProfile } from "@/lib/leads-store";
import {
  addOns,
  clampGuestCount,
  eventPackages,
  getAllowedMealPlansForSlot,
  isCorporateOccasion,
  MAX_GUESTS,
  occasionOptions,
  PACKAGE_D_SESSIONS,
  type AddOnItem,
  type PackageCode,
  type PackageDSession,
} from "@/lib/site-data";

export type MealPlanName =
  | "Breakfast Menu"
  | "Lunch Menu"
  | "Dinner Menu"
  | "North Indian Menu";

export interface BreakfastChoice {
  category: "Poori" | "Dosa" | "Uthappam";
  option: string;
}

const STORAGE_KEY = "budzet_kalyanam_cart_v1";
const GST_RATE = 0.18;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getLeadGreeting(lead: PublicLeadProfile | null | undefined): string {
  if (!lead) return "";
  return lead.isReturningUser ? `Hello, ${lead.name}!` : `Welcome, ${lead.name}!`;
}

interface PersistedCartState {
  leadSession: PublicLeadProfile | null;
  bookingId: string | null;
  guestCount: number;
  occasion: string;
  specialRequests: string;
  selectedDate: string;
  selectedSlotId: ScheduleSlotId | null;
  selectedPackageCode: PackageCode | null;
  packageDSession: PackageDSession;
  selectedAcOption: AcOption;
  packageAdded: boolean;
  menuSelection: MealPlanName | null;
  breakfastChoice: BreakfastChoice | null;
  menuOptionSelections: Record<string, string>;
  cartAddOnIds: string[];
  addOnQuantities: Record<string, number>;
}

interface CartContextValue {
  leadSession: PublicLeadProfile | null;
  setLeadSession: (lead: PublicLeadProfile | null) => void;
  logoutLead: () => Promise<void>;
  bookingId: string | null;

  guestCount: number;
  setGuestCount: (count: number) => void;
  occasion: string;
  setOccasion: (occasion: string) => void;
  specialRequests: string;
  setSpecialRequests: (notes: string) => void;

  selectedDate: string;
  setSelectedDate: (date: string) => void;
  slotStatuses: SlotAvailabilityStatus[];
  setSlotStatuses: (statuses: SlotAvailabilityStatus[]) => void;
  availabilityChecked: boolean;
  setAvailabilityChecked: (checked: boolean) => void;

  selectedSlotId: ScheduleSlotId | null;
  setSelectedSlotId: (slotId: ScheduleSlotId | null) => void;
  selectedPackageCode: PackageCode | null;
  packageDSession: PackageDSession;
  setPackageDSession: (session: PackageDSession) => void;
  selectedAcOption: AcOption;
  setSelectedAcOption: (ac: AcOption) => void;
  packageAdded: boolean;
  addPackageToCart: (
    packageOrSlot: PackageCode,
    acOption?: AcOption,
    dSession?: PackageDSession,
  ) => void;
  removePackageFromCart: () => void;

  menuSelection: MealPlanName | null;
  setMenuSelection: (menu: MealPlanName | null) => void;
  breakfastChoice: BreakfastChoice | null;
  setBreakfastChoice: (choice: BreakfastChoice | null) => void;
  menuOptionSelections: Record<string, string>;
  setMenuOptionSelection: (itemKey: string, choice: string | null) => void;

  cartAddOnIds: string[];
  addOnQuantities: Record<string, number>;
  getAddOnQty: (item: AddOnItem) => number;
  setAddOnQty: (id: string, qty: number | null) => void;
  toggleAddOnInCart: (id: string) => void;
  removeAddOnFromCart: (id: string) => void;
  waterBottleQty: number;
  setWaterBottleQty: (qty: number) => void;
  valetDriverQty: number;
  setValetDriverQty: (qty: number) => void;

  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  profileOpen: boolean;
  setProfileOpen: (open: boolean) => void;
  loginNotice: string | null;
  clearLoginNotice: () => void;
  isLoggedIn: boolean;

  activePackageSummary: {
    packageCode: PackageCode;
    packageDSession?: PackageDSession;
    slotId: ScheduleSlotId;
    acOption: AcOption;
    label: string;
    shortTitle: string;
    timing: string;
    basePrice: number;
  } | null;
  resolvedCartAddOns: BookingAddOnItem[];
  packageBaseAmount: number;
  addOnsBaseAmount: number;
  subtotalBeforeGst: number;
  gstAmount: number;
  grandTotalWithGst: number;
  cartItemCount: number;
  clearCartItems: () => void;
  syncLeadStatus: (status: "cart_active" | "payment_pending") => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [leadSession, setLeadSessionState] = useState<PublicLeadProfile | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [guestCount, setGuestCountState] = useState<number>(300);
  const [occasion, setOccasionState] = useState<string>(occasionOptions[0]);
  const [specialRequests, setSpecialRequests] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState("");
  const [slotStatuses, setSlotStatuses] = useState<SlotAvailabilityStatus[]>([]);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<ScheduleSlotId | null>(null);
  const [selectedPackageCode, setSelectedPackageCode] = useState<PackageCode | null>(null);
  const [packageDSession, setPackageDSessionState] = useState<PackageDSession>("morning");
  const [selectedAcOption, setSelectedAcOption] = useState<AcOption>("with-ac");
  const [packageAdded, setPackageAdded] = useState(false);
  const [menuSelection, setMenuSelectionState] = useState<MealPlanName | null>(null);
  const [breakfastChoice, setBreakfastChoiceState] = useState<BreakfastChoice | null>(null);
  const [menuOptionSelections, setMenuOptionSelectionsState] = useState<Record<string, string>>({});
  const [cartAddOnIds, setCartAddOnIds] = useState<string[]>([]);
  const [addOnQuantities, setAddOnQuantities] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loginNotice, setLoginNotice] = useState<string | null>(null);

  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loginNoticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const allocatingIdRef = useRef(false);

  const isLoggedIn = Boolean(leadSession?.otpVerified);

  const clearLoginNotice = useCallback(() => {
    setLoginNotice(null);
  }, []);

  const requireLoginForCart = useCallback((): boolean => {
    if (leadSession?.otpVerified) return true;
    setLoginNotice(
      "Please login first in the Availability section below/above before adding items to your cart.",
    );
    if (loginNoticeTimerRef.current) clearTimeout(loginNoticeTimerRef.current);
    loginNoticeTimerRef.current = setTimeout(() => {
      setLoginNotice(null);
    }, 6000);
    if (typeof document !== "undefined") {
      const availEl = document.getElementById("availability");
      if (availEl) {
        availEl.scrollIntoView({ behavior: "auto", block: "start" });
      } else {
        router.push("/#availability");
      }
    }
    return false;
  }, [leadSession?.otpVerified, router]);

  // Hydrate saved cart & OTP session cleanly after mount
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
          if (parsed.leadSession) setLeadSessionState(parsed.leadSession);
          const sessionVerified = Boolean(parsed.leadSession?.otpVerified);
          if (parsed.bookingId && sessionVerified) setBookingId(parsed.bookingId);
          if (typeof parsed.guestCount === "number" && parsed.guestCount >= 1) {
            setGuestCountState(clampGuestCount(parsed.guestCount));
          }
          if (parsed.occasion) setOccasionState(parsed.occasion);
          if (typeof parsed.specialRequests === "string") {
            setSpecialRequests(parsed.specialRequests);
          }
          if (sessionVerified) {
            if (parsed.selectedDate) setSelectedDate(parsed.selectedDate);
            if (parsed.selectedSlotId) setSelectedSlotId(parsed.selectedSlotId);
            if (parsed.selectedPackageCode) {
              setSelectedPackageCode(parsed.selectedPackageCode);
            } else if (parsed.selectedSlotId) {
              setSelectedPackageCode(parsed.selectedSlotId);
            }
            if (parsed.packageDSession) setPackageDSessionState(parsed.packageDSession);
            setSelectedAcOption("with-ac");
            if (typeof parsed.packageAdded === "boolean") setPackageAdded(parsed.packageAdded);
            if (parsed.menuSelection) setMenuSelectionState(parsed.menuSelection);
            if (parsed.breakfastChoice) setBreakfastChoiceState(parsed.breakfastChoice);
            if (
              parsed.menuOptionSelections &&
              typeof parsed.menuOptionSelections === "object"
            ) {
              setMenuOptionSelectionsState(parsed.menuOptionSelections);
            }
            if (Array.isArray(parsed.cartAddOnIds)) setCartAddOnIds(parsed.cartAddOnIds);
            if (parsed.addOnQuantities && typeof parsed.addOnQuantities === "object") {
              setAddOnQuantities(parsed.addOnQuantities);
            }
          }
        }
      } catch {
        // Ignore corrupted storage
      }
      setHydrated(true);
    });
  }, []);

  // Persist to sessionStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const snapshot: PersistedCartState = {
        leadSession,
        bookingId,
        guestCount,
        occasion,
        specialRequests,
        selectedDate,
        selectedSlotId,
        selectedPackageCode,
        packageDSession,
        selectedAcOption,
        packageAdded,
        menuSelection,
        breakfastChoice,
        menuOptionSelections,
        cartAddOnIds,
        addOnQuantities,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    leadSession,
    bookingId,
    guestCount,
    occasion,
    specialRequests,
    selectedDate,
    selectedSlotId,
    selectedPackageCode,
    packageDSession,
    selectedAcOption,
    packageAdded,
    menuSelection,
    breakfastChoice,
    menuOptionSelections,
    cartAddOnIds,
    addOnQuantities,
  ]);

  const setGuestCount = useCallback((rawCount: number) => {
    const safe = clampGuestCount(rawCount, 1);
    setGuestCountState(safe);
    setLeadSessionState((prev) => (prev ? { ...prev, guests: String(safe) } : prev));
    // Propagate updated guest count directly to all guest-based and water-bottle add-ons
    setAddOnQuantities((prev) => {
      const next: Record<string, number> = {};
      for (const [id, qty] of Object.entries(prev)) {
        const item = addOns.find((entry) => entry.id === id);
        if (item?.pricingType === "fixed-per-driver") {
          next[id] = qty;
        }
      }
      return next;
    });
  }, []);

  const setOccasion = useCallback((nextOccasion: string) => {
    setOccasionState(nextOccasion);
    setLeadSessionState((prev) =>
      prev ? { ...prev, occasion: nextOccasion } : prev,
    );
    if (!isCorporateOccasion(nextOccasion)) {
      const corpIds = new Set(
        addOns.filter((a) => a.corporateOnly).map((a) => a.id),
      );
      setCartAddOnIds((prev) => prev.filter((id) => !corpIds.has(id)));
    }
  }, []);

  const setLeadSession = useCallback((lead: PublicLeadProfile | null) => {
    setLeadSessionState(lead);
    if (lead?.otpVerified) {
      setLoginNotice(null);
    }
    if (lead?.loginId) {
      setBookingId(lead.loginId);
    }
    if (lead?.occasion) {
      setOccasionState(lead.occasion);
    }
    if (lead?.guests) {
      const g = Number.parseInt(lead.guests, 10);
      if (Number.isFinite(g) && g >= 1) {
        setGuestCountState(clampGuestCount(g));
      }
    }
  }, []);

  const logoutLead = useCallback(async () => {
    setLeadSessionState(null);
    setBookingId(null);
    setAvailabilityChecked(false);
    setSlotStatuses([]);
    setSelectedDate("");
    setSelectedSlotId(null);
    setSelectedPackageCode(null);
    setPackageAdded(false);
    setMenuSelectionState(null);
    setBreakfastChoiceState(null);
    setMenuOptionSelectionsState({});
    setCartAddOnIds([]);
    setAddOnQuantities({});
    try {
      await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
    } catch {
      // Ignore network errors on logout
    }
  }, []);

  const setMenuSelection = useCallback(
    (menu: MealPlanName | null) => {
      if (menu !== null && !requireLoginForCart()) return;
      setMenuSelectionState(menu);
    },
    [requireLoginForCart],
  );

  const setBreakfastChoice = useCallback(
    (choice: BreakfastChoice | null) => {
      if (choice !== null && !requireLoginForCart()) return;
      setBreakfastChoiceState(choice);
    },
    [requireLoginForCart],
  );

  const setMenuOptionSelection = useCallback(
    (itemKey: string, choice: string | null) => {
      if (choice !== null && !requireLoginForCart()) return;
      setMenuOptionSelectionsState((prev) => {
        if (!choice) {
          const next = { ...prev };
          delete next[itemKey];
          return next;
        }
        return { ...prev, [itemKey]: choice };
      });
    },
    [requireLoginForCart],
  );

  const setPackageDSession = useCallback(
    (session: PackageDSession) => {
      setPackageDSessionState(session);
      if (selectedPackageCode === "D") {
        setSelectedSlotId(PACKAGE_D_SESSIONS[session].physicalSlotId);
      }
    },
    [selectedPackageCode],
  );

  const addPackageToCart = useCallback(
    (
      packageOrSlot: PackageCode,
      acOption: AcOption = "with-ac",
      dSessionOverride?: PackageDSession,
    ) => {
      if (!requireLoginForCart()) return;
      void acOption;
      const nextDSession = dSessionOverride ?? packageDSession;
      if (dSessionOverride) {
        setPackageDSessionState(dSessionOverride);
      }

      const physicalSlot: ScheduleSlotId =
        packageOrSlot === "D"
          ? PACKAGE_D_SESSIONS[nextDSession].physicalSlotId
          : packageOrSlot;

      setSelectedPackageCode(packageOrSlot);
      setSelectedSlotId(physicalSlot);
      setSelectedAcOption("with-ac");
      setPackageAdded(true);

      const allowedMenus = getAllowedMealPlansForSlot(packageOrSlot);
      setMenuSelectionState((prev) => {
        if (packageOrSlot === "D") return null;
        if (prev && allowedMenus.includes(prev)) return prev;
        return allowedMenus[0] ?? null;
      });
      if (packageOrSlot === "B" || packageOrSlot === "D") {
        setBreakfastChoiceState(null);
      }
      setCartAddOnIds((prev) =>
        prev.filter((id) => {
          const item = addOns.find((a) => a.id === id);
          if (item?.allowedPackages) {
            return item.allowedPackages.includes(packageOrSlot);
          }
          if (item?.allowedSlots) {
            if (packageOrSlot === "D") return true;
            return item.allowedSlots.includes(packageOrSlot);
          }
          return true;
        }),
      );
    },
    [packageDSession, requireLoginForCart],
  );

  const removePackageFromCart = useCallback(() => {
    setPackageAdded(false);
    setSelectedPackageCode(null);
  }, []);

  const toggleAddOnInCart = useCallback(
    (id: string) => {
      if (!requireLoginForCart()) return;
      setCartAddOnIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [requireLoginForCart],
  );

  const removeAddOnFromCart = useCallback((id: string) => {
    setCartAddOnIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const setAddOnQty = useCallback((id: string, qty: number | null) => {
    setAddOnQuantities((prev) => {
      if (qty === null || !Number.isFinite(qty) || qty < 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      const item = addOns.find((entry) => entry.id === id);
      const maxForItem =
        item?.pricingType === "fixed-per-driver"
          ? 50
          : item?.pricingType === "fixed-per-unit"
            ? 5000
            : MAX_GUESTS;
      return { ...prev, [id]: Math.max(1, Math.min(maxForItem, Math.round(qty))) };
    });
  }, []);

  const getAddOnQty = useCallback(
    (item: AddOnItem): number => {
      if (typeof addOnQuantities[item.id] === "number") {
        const raw = Math.max(1, addOnQuantities[item.id]);
        return item.pricingType === "fixed-per-person"
          ? Math.min(MAX_GUESTS, raw)
          : raw;
      }
      if (item.pricingType === "fixed-per-driver") {
        return item.defaultQty ?? 1;
      }
      return clampGuestCount(guestCount);
    },
    [addOnQuantities, guestCount],
  );

  const waterBottleQty = addOnQuantities["water-bottle"] ?? guestCount;
  const valetDriverQty = addOnQuantities["valet-parking"] ?? 1;
  const setWaterBottleQty = useCallback(
    (qty: number) => setAddOnQty("water-bottle", qty),
    [setAddOnQty],
  );
  const setValetDriverQty = useCallback(
    (qty: number) => setAddOnQty("valet-parking", qty),
    [setAddOnQty],
  );

  const clearCartItems = useCallback(() => {
    setBookingId(null);
    setPackageAdded(false);
    setSelectedPackageCode(null);
    setMenuSelectionState(null);
    setBreakfastChoiceState(null);
    setMenuOptionSelectionsState({});
    setCartAddOnIds([]);
    setAddOnQuantities({});
    setAvailabilityChecked(false);
    setSlotStatuses([]);
  }, []);

  const activePackageSummary = useMemo(() => {
    if (!packageAdded) return null;
    const pkgCode: PackageCode = selectedPackageCode ?? selectedSlotId ?? "A";
    if (pkgCode === "D") {
      const sessionInfo = PACKAGE_D_SESSIONS[packageDSession];
      return {
        packageCode: "D" as PackageCode,
        packageDSession,
        slotId: sessionInfo.physicalSlotId,
        acOption: "with-ac" as AcOption,
        label: `Package D — Hall Rent Only · ${sessionInfo.label} (${formatInr(sessionInfo.numericPrice)} + GST)`,
        shortTitle: `Package D · ${sessionInfo.shortLabel} (Hall Only)`,
        timing: sessionInfo.timing,
        basePrice: sessionInfo.numericPrice,
      };
    }

    const pkg =
      eventPackages.find((p) => p.packageCode === pkgCode) ?? eventPackages[0];
    const basePrice = pkg.priceWithAcNumeric;
    const acLabel = "With A/C";
    return {
      packageCode: pkg.packageCode,
      slotId: pkg.slotId,
      acOption: "with-ac" as AcOption,
      label: `${pkg.code} — ${acLabel} Package (${formatInr(basePrice)} + GST)`,
      shortTitle: `${pkg.code} (${acLabel})`,
      timing: pkg.timing,
      basePrice,
    };
  }, [packageAdded, selectedPackageCode, selectedSlotId, packageDSession]);

  const resolveAddOnItem = useCallback(
    (item: AddOnItem): BookingAddOnItem => {
      const slotKey = selectedSlotId ?? "A";
      if (item.pricingType === "package-based" && item.packagePrices) {
        const unitPrice = item.packagePrices[slotKey];
        return {
          id: item.id,
          title: item.title,
          priceLabel: `${formatInr(unitPrice)} ${item.packagePrices.extraNote ?? ""}`.trim(),
          baseAmount: unitPrice,
        };
      }
      if (item.pricingType === "fixed-per-driver" && item.numericPrice) {
        const qty = getAddOnQty(item);
        return {
          id: item.id,
          title: item.title,
          quantity: qty,
          priceLabel: `${formatInr(item.numericPrice)}/driver (4 hrs) × ${qty}`,
          baseAmount: item.numericPrice * qty,
        };
      }
      if (item.pricingType === "fixed-per-unit" && item.numericPrice) {
        const qty = getAddOnQty(item);
        return {
          id: item.id,
          title: item.title,
          quantity: qty,
          priceLabel: `${formatInr(item.numericPrice)}/each × ${qty}`,
          baseAmount: item.numericPrice * qty,
        };
      }
      if (item.pricingType === "fixed-per-person" && item.numericPrice) {
        const qty = getAddOnQty(item);
        return {
          id: item.id,
          title: item.title,
          quantity: qty,
          priceLabel: `${formatInr(item.numericPrice)} × ${qty} guests`,
          baseAmount: item.numericPrice * qty,
        };
      }
      return {
        id: item.id,
        title: item.title,
        priceLabel:
          item.price === "Price TBA" || item.price.includes("Unit")
            ? item.price
            : "On Request (Charges confirmed separately)",
        baseAmount: 0,
      };
    },
    [selectedSlotId, getAddOnQty],
  );

  const resolvedCartAddOns = useMemo(
    () =>
      addOns
        .filter((item) => cartAddOnIds.includes(item.id))
        .map(resolveAddOnItem),
    [cartAddOnIds, resolveAddOnItem],
  );

  const packageBaseAmount = activePackageSummary?.basePrice ?? 0;
  const addOnsBaseAmount = useMemo(
    () => resolvedCartAddOns.reduce((sum, item) => sum + item.baseAmount, 0),
    [resolvedCartAddOns],
  );
  const subtotalBeforeGst = packageBaseAmount + addOnsBaseAmount;
  const gstAmount = Math.round(subtotalBeforeGst * GST_RATE);
  const grandTotalWithGst = subtotalBeforeGst + gstAmount;

  const menuOptionCount = Object.keys(menuOptionSelections).length;
  const cartItemCount =
    (packageAdded ? 1 : 0) +
    (menuSelection ? 1 : 0) +
    (breakfastChoice ? 1 : 0) +
    (menuOptionCount > 0 ? 1 : 0) +
    cartAddOnIds.length;

  // Allocate a sequential Booking ID as soon as an item is added to cart or checkout begins
  useEffect(() => {
    if (!hydrated) return;
    if (bookingId || (cartItemCount === 0 && !selectedDate)) return;
    if (allocatingIdRef.current) return;

    allocatingIdRef.current = true;
    fetch("/api/orders/allocate", { method: "POST" })
      .then((res) => (res.ok ? (res.json() as Promise<{ bookingId?: string }>) : null))
      .then((data) => {
        if (data?.bookingId) {
          setBookingId((prev) => prev ?? data.bookingId ?? null);
        }
      })
      .catch(() => {
        // Ignore allocation failures until retry
      })
      .finally(() => {
        allocatingIdRef.current = false;
      });
  }, [hydrated, bookingId, cartItemCount, selectedDate]);

  const leadLoginId = leadSession?.loginId;
  const leadOtpVerified = Boolean(leadSession?.otpVerified);

  const syncLeadProgress = useCallback(
    async (explicitStatus?: "cart_active" | "payment_pending") => {
      if (!leadOtpVerified || !leadLoginId) return;
      try {
        await fetch("/api/leads", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            loginId: leadLoginId,
            bookingId: bookingId ?? undefined,
            occasion,
            guests: String(guestCount),
            specialRequests,
            selectedDate,
            selectedSlotId: selectedSlotId ?? "",
            selectedAcOption: packageAdded ? selectedAcOption : "",
            packageLabel: activePackageSummary?.label ?? "",
            menuSelection: menuSelection ?? "",
            breakfastChoice: breakfastChoice
              ? `${breakfastChoice.category}: ${breakfastChoice.option}`
              : "",
            menuCustomizations: menuOptionSelections,
            cartAddOns: resolvedCartAddOns,
            estimatedTotalWithGst: grandTotalWithGst,
            status: explicitStatus ?? (cartItemCount > 0 ? "cart_active" : undefined),
          }),
        });
      } catch {
        // Best-effort lead sync
      }
    },
    [
      leadOtpVerified,
      leadLoginId,
      bookingId,
      occasion,
      guestCount,
      specialRequests,
      selectedDate,
      selectedSlotId,
      packageAdded,
      selectedAcOption,
      activePackageSummary,
      menuSelection,
      breakfastChoice,
      menuOptionSelections,
      resolvedCartAddOns,
      grandTotalWithGst,
      cartItemCount,
    ],
  );

  useEffect(() => {
    if (!hydrated || !leadOtpVerified) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      void syncLeadProgress();
    }, 650);
    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [hydrated, leadOtpVerified, syncLeadProgress]);

  const syncLeadStatus = useCallback(
    async (status: "cart_active" | "payment_pending") => {
      await syncLeadProgress(status);
    },
    [syncLeadProgress],
  );

  const unifiedBookingId = leadSession?.loginId ?? bookingId;

  const value = useMemo<CartContextValue>(
    () => ({
      leadSession,
      setLeadSession,
      logoutLead,
      bookingId: unifiedBookingId,
      guestCount,
      setGuestCount,
      occasion,
      setOccasion,
      specialRequests,
      setSpecialRequests,
      selectedDate,
      setSelectedDate,
      slotStatuses,
      setSlotStatuses,
      availabilityChecked,
      setAvailabilityChecked,
      selectedSlotId,
      setSelectedSlotId,
      selectedPackageCode,
      packageDSession,
      setPackageDSession,
      selectedAcOption,
      setSelectedAcOption,
      packageAdded,
      addPackageToCart,
      removePackageFromCart,
      menuSelection,
      setMenuSelection,
      breakfastChoice,
      setBreakfastChoice,
      menuOptionSelections,
      setMenuOptionSelection,
      cartAddOnIds,
      addOnQuantities,
      getAddOnQty,
      setAddOnQty,
      toggleAddOnInCart,
      removeAddOnFromCart,
      waterBottleQty,
      setWaterBottleQty,
      valetDriverQty,
      setValetDriverQty,
      cartOpen,
      setCartOpen,
      profileOpen,
      setProfileOpen,
      loginNotice,
      clearLoginNotice,
      isLoggedIn,
      activePackageSummary,
      resolvedCartAddOns,
      packageBaseAmount,
      addOnsBaseAmount,
      subtotalBeforeGst,
      gstAmount,
      grandTotalWithGst,
      cartItemCount,
      clearCartItems,
      syncLeadStatus,
    }),
    [
      leadSession,
      setLeadSession,
      logoutLead,
      unifiedBookingId,
      guestCount,
      setGuestCount,
      occasion,
      setOccasion,
      specialRequests,
      selectedDate,
      slotStatuses,
      selectedSlotId,
      availabilityChecked,
      selectedPackageCode,
      packageDSession,
      setPackageDSession,
      selectedAcOption,
      packageAdded,
      addPackageToCart,
      removePackageFromCart,
      menuSelection,
      setMenuSelection,
      breakfastChoice,
      setBreakfastChoice,
      menuOptionSelections,
      setMenuOptionSelection,
      cartAddOnIds,
      addOnQuantities,
      getAddOnQty,
      setAddOnQty,
      toggleAddOnInCart,
      removeAddOnFromCart,
      waterBottleQty,
      setWaterBottleQty,
      valetDriverQty,
      setValetDriverQty,
      cartOpen,
      profileOpen,
      loginNotice,
      clearLoginNotice,
      isLoggedIn,
      activePackageSummary,
      resolvedCartAddOns,
      packageBaseAmount,
      addOnsBaseAmount,
      subtotalBeforeGst,
      gstAmount,
      grandTotalWithGst,
      cartItemCount,
      clearCartItems,
      syncLeadStatus,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}

"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  Check,
  ChevronRight,
  Clock,
  MessageSquareText,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import {
  breads,
  contact,
  dolci,
  focaccia,
  focacciaSizes,
  menuVisuals,
  orderingRules,
  specialOrders,
  tagDefinitions,
  type FocacciaSize,
  type MenuCategory,
  type MenuItem,
} from "@/lib/daje-data";
import {
  getOrderLeadTime,
  inputValueToDate,
  isDajeOpenDay,
  orderTimingRules,
  type BulkTimingRule,
  type OrderScheduleType,
} from "@/lib/order-rules";
import { readSavedOrder, writeSavedOrder, type SavedOrder } from "@/lib/saved-order";

type CartLine = {
  key: string;
  name: string;
  group: string;
  variant?: string;
  unitPrice: number;
  qty: number;
  noticeDays: number;
  isSpecialOrder?: boolean;
  bulkRule?: BulkTimingRule;
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const scheduleOptions: { id: OrderScheduleType; label: string; helper: string }[] = [
  { id: "one-time", label: "One-time pickup", helper: "Best for a specific day or event." },
  { id: "weekly", label: "Weekly standing order", helper: "For offices, families, and regular weekend tables." },
  { id: "monthly", label: "Monthly standing order", helper: "Good for clubs, teams, and recurring gatherings." },
  { id: "daily", label: "Daily standing order", helper: "For hospitality, offices, and reliable repeat needs." },
  { id: "holiday", label: "Holiday / event order", helper: "Use for Easter, holidays, parties, and larger quantities." },
];

const pickupWindows = [
  "Opening to 9:30 AM",
  "9:30 AM to 11:30 AM",
  "11:30 AM to 1:30 PM",
  "After 1:30 PM / before close",
];

const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 120;
const MAX_RECURRING_LENGTH = 180;
const MAX_NOTES_LENGTH = 280;

const quickTextBody = "Hi Daje, I would like to pre-order for pickup. My name is __.";
const quickTextHref = `sms:${contact.preorderSms}?&body=${encodeURIComponent(quickTextBody)}`;

const categoryTabs: { id: MenuCategory; label: string }[] = [
  { id: "focaccia", label: "Focaccia" },
  { id: "dolci", label: "Dolci" },
  { id: "breads", label: "Bread" },
  { id: "special", label: "Party & Catering" },
];

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function cleanPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return digits;
}

function normalizeFreeText(value: string, maxLength: number) {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLength);
}

function makeOrderId() {
  const bytes = new Uint8Array(4);
  window.crypto?.getRandomValues(bytes);
  const random = Array.from(bytes, (byte) => byte.toString(36).padStart(2, "0")).join("").slice(0, 6).toUpperCase();
  return `DAJE-${Date.now().toString(36).slice(-4).toUpperCase()}-${random}`;
}

function formatDateValue(value: string) {
  const date = inputValueToDate(value);
  return date ? dateFormatter.format(date) : "Daje to confirm";
}

function getFocacciaPrice(item: MenuItem, selectedSize: FocacciaSize) {
  if (selectedSize.id === "regular") return item.regularPrice ?? selectedSize.price;
  return selectedSize.price;
}

function findOption(item: MenuItem, optionId: string) {
  return item.options?.find((option) => option.id === optionId) ?? item.options?.[0] ?? null;
}

function isSpecialOrderItem(item: MenuItem) {
  return item.category === "Special Orders" || (item.noticeDays ?? 0) >= orderTimingRules.specialOrderBufferDays;
}

function getBulkRule(item: MenuItem): BulkTimingRule | undefined {
  if (!item.bulkQty || !item.bulkBusinessDays) return undefined;

  return {
    group: item.category ?? item.id,
    label: item.category ?? item.name,
    minQty: item.bulkQty,
    businessDays: item.bulkBusinessDays,
  };
}

function OrderTracker({
  customerReady,
  scheduleReady,
  savedOrder,
}: {
  customerReady: boolean;
  scheduleReady: boolean;
  savedOrder: SavedOrder | null;
}) {
  const steps = [
    { label: "Cart built", active: true },
    { label: "Phone captured", active: customerReady },
    { label: "Pickup scheduled", active: scheduleReady },
    { label: "Text draft opened", active: Boolean(savedOrder) },
    { label: "Daje confirms + payment", active: false },
    { label: "Baked fresh + pickup", active: false },
  ];

  return (
    <div className="tracker" aria-label="Daje order tracker">
      <div className="tracker-head">
        <div>
          <p className="micro">What happens next</p>
          <h3>Text, confirm, bake fresh.</h3>
        </div>
        <ShieldCheck aria-hidden="true" />
      </div>
      <div className="tracker-steps">
        {steps.map((step, index) => (
          <div className={`tracker-step ${step.active ? "is-active" : ""}`} key={step.label}>
            <span className="tracker-dot">{step.active ? <Check size={13} /> : index + 1}</span>
            <span>{step.label}</span>
          </div>
        ))}
      </div>
      <p className="tracker-note">
        The site opens a text draft. Daje confirms availability, pickup timing, and payment before baking.
      </p>
      {savedOrder ? (
        <div className="tracker-ticket">
          <span>{savedOrder.id}</span>
          <strong>{savedOrder.pickupLabel}</strong>
        </div>
      ) : null}
    </div>
  );
}

function RuleCard() {
  return (
    <div className="order-rules" aria-label="Ordering rules">
      <article>
        <CalendarClock size={18} aria-hidden="true" />
        <div>
          <h3>Walk in fresh. Pre-order to guarantee.</h3>
          <p>{orderingRules.walkIns}</p>
        </div>
      </article>
      <article>
        <Clock size={18} aria-hidden="true" />
        <div>
          <h3>Special orders need a 5-day buffer.</h3>
          <p>{orderingRules.special}</p>
        </div>
      </article>
      <article>
        <Clock size={18} aria-hidden="true" />
        <div>
          <h3>6+ croissants are made to order.</h3>
          <p>{orderingRules.croissants}</p>
        </div>
      </article>
    </div>
  );
}

function CategoryLead({ activeTab }: { activeTab: MenuCategory }) {
  const visual = menuVisuals[activeTab];

  return (
    <div className="category-lead">
      <Image src={visual.image} alt="" width={340} height={220} />
      <div>
        <p className="micro">{visual.label}</p>
        <h3>{visual.title}</h3>
        <p>{visual.copy}</p>
      </div>
    </div>
  );
}

export function OrderSystem() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("focaccia");
  const [size, setSize] = useState<FocacciaSize>(focacciaSizes[1]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupWindow, setPickupWindow] = useState("");
  const [scheduleType, setScheduleType] = useState<OrderScheduleType>("one-time");
  const [recurringDetails, setRecurringDetails] = useState("");
  const [notes, setNotes] = useState("");
  const [commitment, setCommitment] = useState(false);
  const [optionSelections, setOptionSelections] = useState<Record<string, string>>({});
  const [savedOrder, setSavedOrder] = useState<SavedOrder | null>(null);

  // Hydrate from localStorage AFTER mount so server + first client render match.
  // Reading storage during useState init causes a hydration mismatch in OrderTracker.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = readSavedOrder();
      if (stored) setSavedOrder(stored);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const leadTime = useMemo(() => getOrderLeadTime(cart, scheduleType), [cart, scheduleType]);

  const subtotal = cart.reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
  const itemCount = cart.reduce((sum, line) => sum + line.qty, 0);
  const phoneDigits = cleanPhone(phone);
  const emailValue = email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
  const emailRequired = scheduleType !== "one-time";
  const emailReady = emailRequired ? emailValid : emailValue.length === 0 || emailValid;
  const selectedPickupDate = inputValueToDate(pickupDate);
  const pickupDateError =
    selectedPickupDate && selectedPickupDate < leadTime.minDate
      ? `Daje's notice rules require ${dateFormatter.format(leadTime.minDate)} or later for this cart.`
      : selectedPickupDate && !isDajeOpenDay(selectedPickupDate)
        ? "Daje is closed Mondays. Choose a Tuesday-Sunday pickup date."
        : "";
  const schedule = scheduleOptions.find((option) => option.id === scheduleType) ?? scheduleOptions[0];
  const customerReady = name.trim().length >= 2 && phoneDigits.length === 10 && emailReady;
  const scheduleReady = Boolean(pickupDate) && Boolean(pickupWindow) && !pickupDateError;
  const canPrepare = cart.length > 0 && customerReady && scheduleReady && commitment;

  function chooseTab(tab: MenuCategory) {
    setActiveTab(tab);
    if (tab === "special") setScheduleType("holiday");
  }

  function trackConversion(name: string, detail: Record<string, string | number> = {}) {
    window.dispatchEvent(new CustomEvent("daje:conversion", { detail: { name, ...detail } }));
  }

  function selectedOptionId(item: MenuItem) {
    return optionSelections[item.id] ?? item.defaultOptionId ?? item.options?.[0]?.id ?? "";
  }

  function updateOption(itemId: string, optionId: string) {
    setOptionSelections((current) => ({ ...current, [itemId]: optionId }));
  }

  function upsertLine(line: Omit<CartLine, "qty">) {
    trackConversion("add_to_cart", { group: line.group, name: line.name, value: line.unitPrice });
    setCart((current) => {
      const existing = current.find((item) => item.key === line.key);
      if (existing) {
        return current.map((item) => (item.key === line.key ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...current, { ...line, qty: 1 }];
    });
  }

  function addFocaccia(item: MenuItem) {
    const unitPrice = getFocacciaPrice(item, size);
    upsertLine({
      key: `focaccia:${item.id}:${size.id}`,
      name: item.name,
      group: "Focaccia",
      variant: `${size.label} - serves ${size.serves}`,
      unitPrice,
      noticeDays: item.noticeDays ?? orderTimingRules.specialOrderBufferDays,
      isSpecialOrder: true,
    });
  }

  function addProduct(item: MenuItem) {
    const optionId = selectedOptionId(item);
    const option = findOption(item, optionId);
    const unitPrice = option?.price ?? item.price ?? 0;
    const optionLabel = option ? `${item.choiceLabel ?? "Option"}: ${option.label}` : undefined;
    upsertLine({
      key: `${item.category ?? "item"}:${item.id}:${option?.id ?? "default"}`,
      name: item.name,
      group: item.category ?? "Bakery",
      variant: optionLabel,
      unitPrice,
      noticeDays: item.noticeDays ?? orderTimingRules.standardNoticeDays,
      isSpecialOrder: isSpecialOrderItem(item),
      bulkRule: getBulkRule(item),
    });
  }

  function setQty(key: string, qty: number) {
    setCart((current) => (qty <= 0 ? current.filter((line) => line.key !== key) : current.map((line) => (line.key === key ? { ...line, qty } : line))));
  }

  function removeLine(key: string) {
    setCart((current) => current.filter((line) => line.key !== key));
  }

  function createSmsBody(orderId: string) {
    const customerName = normalizeFreeText(name, MAX_NAME_LENGTH);
    const customerEmail = normalizeFreeText(emailValue, MAX_EMAIL_LENGTH);
    const recurring = normalizeFreeText(recurringDetails, MAX_RECURRING_LENGTH);
    const orderNotes = normalizeFreeText(notes, MAX_NOTES_LENGTH);
    const lines = cart.map((line) => {
      const variant = line.variant ? ` (${line.variant})` : "";
      return `${line.qty} x ${line.name}${variant} - ${money.format(line.unitPrice * line.qty)}`;
    });

    return [
      `Daje preorder request ${orderId}`,
      `Customer: ${customerName}`,
      `Customer phone: ${formatPhone(phoneDigits)}`,
      customerEmail ? `Customer email: ${customerEmail}` : "",
      `Schedule type: ${schedule.label}`,
      `Requested pickup/start date: ${formatDateValue(pickupDate)}`,
      `Pickup window: ${pickupWindow}`,
      scheduleType !== "one-time" || recurring ? `Recurring / event details: ${recurring || "Daje to confirm cadence and end date."}` : "",
      "",
      "Order:",
      ...lines,
      `Total estimate: ${money.format(subtotal)} - Daje confirms final total and payment.`,
      orderNotes ? `Notes: ${orderNotes}` : "",
      "",
      `Lead-time policy: earliest allowed pickup is ${dateFormatter.format(leadTime.minDate)}. ${leadTime.reasons.join(" ")}`,
      "I understand pre-orders are confirmed by payment only, no online payment has been collected, and Daje must confirm availability before baking. I can receive text reminders for pickup.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handlePrepareText() {
    if (!canPrepare) return;
    const order: SavedOrder = {
      id: makeOrderId(),
      createdAt: new Date().toISOString(),
      pickupLabel: `${formatDateValue(pickupDate)}, ${pickupWindow}`,
      total: subtotal,
      count: itemCount,
    };
    writeSavedOrder(order);
    setSavedOrder(order);
    trackConversion("open_preorder_text", { count: itemCount, value: subtotal });
    const body = createSmsBody(order.id);
    // Open the SMS draft in a new "tab" so the customer's history is preserved,
    // then navigate this tab to the thanks page so they have a record.
    window.open(`sms:${contact.preorderSms}?&body=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    window.location.assign("/preorder/thanks");
  }

  function clearOrder() {
    setCart([]);
    setNotes("");
    setRecurringDetails("");
    setCommitment(false);
  }

  function renderProductList(items: MenuItem[], className = "menu-grid") {
    return (
      <div className={className}>
        {items.map((item) => {
          const optionId = selectedOptionId(item);
          const option = findOption(item, optionId);
          const price = option?.price ?? item.price ?? 0;

          return (
            <article className="product-card" key={item.id}>
              <div className="product-card-media">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={320}
                  height={220}
                  sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 240px"
                />
                {item.featured ? <span className="product-badge">Popular</span> : null}
              </div>
              <div className="product-card-body">
                <h3>{item.name}</h3>
                <p>{item.notes}</p>
                {item.options ? (
                  <label className="option-field" htmlFor={`${item.id}-option`}>
                    {item.choiceLabel ?? "Option"}
                    <select id={`${item.id}-option`} value={optionId} onChange={(event) => updateOption(item.id, event.target.value)}>
                      {item.options.map((choice) => (
                        <option key={choice.id} value={choice.id}>
                          {choice.label}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
                <div className="product-card-foot">
                  <div className="product-meta">
                    {item.noticeDays && item.noticeDays >= orderTimingRules.specialOrderBufferDays ? (
                      <em>5-day buffer</em>
                    ) : item.bulkQty && item.bulkBusinessDays ? (
                      <em>
                        {item.bulkQty}+ = {item.bulkBusinessDays} biz days
                      </em>
                    ) : null}
                    <strong>{price ? money.format(price) : "Daje confirms"}</strong>
                  </div>
                  <button className="product-add" onClick={() => addProduct(item)} type="button" aria-label={`Add ${item.name}`}>
                    <Plus size={18} aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  function renderFocacciaGrid(items: MenuItem[]) {
    return (
      <div className="menu-grid">
        {items.map((item) => {
          const price = getFocacciaPrice(item, size);
          return (
            <article className="product-card" key={item.id}>
              <div className="product-card-media">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={320}
                  height={220}
                  sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 240px"
                />
                {item.featured ? <span className="product-badge">Popular</span> : null}
              </div>
              <div className="product-card-body">
                <h3>{item.name}</h3>
                <p>{item.notes}</p>
                <div className="product-card-foot">
                  <div className="product-meta">
                    {item.tag ? <em className="product-tag">{item.tag}</em> : null}
                    <strong>{money.format(price)}</strong>
                  </div>
                  <button className="product-add" onClick={() => addFocaccia(item)} type="button" aria-label={`Add ${item.name}`}>
                    <Plus size={18} aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="order-shell">
      <div className="order-main">
        <div className="menu-toolbar">
          <div>
            <p className="micro">Year-round pre-orders</p>
            <h2>Build a pickup request. Daje confirms before baking.</h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {categoryTabs.map((tab) => (
              <button
                aria-controls={`${tab.id}-panel`}
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? "active" : ""}
                id={`${tab.id}-tab`}
                key={tab.id}
                onClick={() => chooseTab(tab.id)}
                role="tab"
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="order-paths" aria-label="Choose an ordering path">
          <a href={quickTextHref} onClick={() => trackConversion("quick_text_click")}>
            <span>Quick Text Order</span>
            <strong>Already know what you want?</strong>
            <small>Open a short text request.</small>
          </a>
          <button type="button" onClick={() => chooseTab("focaccia")}>
            <span>Build Pickup Order</span>
            <strong>Focaccia, dolci, and bread.</strong>
            <small>Add items, then send a clean text.</small>
          </button>
          <button type="button" onClick={() => chooseTab("special")}>
            <span>Plan Party Order</span>
            <strong>Boards, full sheets, holidays.</strong>
            <small>Uses Daje&apos;s larger-order lead time.</small>
          </button>
        </div>

        <CategoryLead activeTab={activeTab} />

        {activeTab === "focaccia" ? (
          <div role="tabpanel" id="focaccia-panel" aria-labelledby="focaccia-tab">
            <div className="size-grid" aria-label="Focaccia sizes">
              {focacciaSizes.map((option) => (
                <button className={`size-card ${size.id === option.id ? "active" : ""}`} key={option.id} onClick={() => setSize(option)} type="button">
                  <span>{option.label}</span>
                  <strong>{option.id === "regular" ? "From $6.00" : money.format(option.price)}</strong>
                  <small>Serves {option.serves}. {option.slices}</small>
                </button>
              ))}
            </div>

            <RuleCard />

            <details className="tag-legend">
              <summary>What do the tags mean?</summary>
              <ul>
                {tagDefinitions.map((tag) => (
                  <li key={tag.id}>
                    <strong>{tag.label}</strong>
                    <span>{tag.meaning}</span>
                  </li>
                ))}
              </ul>
            </details>

            {renderFocacciaGrid(focaccia)}
          </div>
        ) : null}

        {activeTab === "dolci" ? (
          <div className="dolci-groups" role="tabpanel" id="dolci-panel" aria-labelledby="dolci-tab">
            <RuleCard />
            {["Bomboloni", "Italian Muffins", "Croissants"].map((group) => (
              <section className="dolci-group" key={group}>
                <div className="dolci-title">
                  <h3>{group}</h3>
                  <p>{group === "Croissants" ? orderingRules.croissants : "Flavor selected before adding to cart."}</p>
                </div>
                {renderProductList(dolci.filter((item) => item.category === group))}
              </section>
            ))}
          </div>
        ) : null}

        {activeTab === "breads" ? (
          <div className="dolci-groups" role="tabpanel" id="breads-panel" aria-labelledby="breads-tab">
            <RuleCard />
            <div className="dolci-title">
              <h3>Fresh bread</h3>
              <p>Limited daily batches; pre-order to reserve larger quantities.</p>
            </div>
            {renderProductList(breads)}
          </div>
        ) : null}

        {activeTab === "special" ? (
          <div className="dolci-groups" role="tabpanel" id="special-panel" aria-labelledby="special-tab">
            <div className="special-panel special-panel-strong">
              <div>
                <p className="micro">Party orders - 5-day buffer</p>
                <h3>Full sheets, antipasto, holidays, and office lunches.</h3>
                <p>{orderingRules.payment}</p>
              </div>
              <div className="chips">
                <span>Holiday planning</span>
                <span>Event pickup windows</span>
                <span>Recurring standing orders</span>
                <span>Payment-confirmed baking</span>
              </div>
            </div>
            <RuleCard />
            {renderProductList(specialOrders, "menu-grid menu-grid-single")}
          </div>
        ) : null}
      </div>

      {cart.length > 0 ? (
        <a className="mobile-cart-jump" href="#checkout">
          View request ({itemCount}) - {money.format(subtotal)}
        </a>
      ) : null}

      <aside className="cart-panel" id="checkout" aria-label="Pre-order cart">
        <div className="cart-head">
          <div>
            <p className="micro">Cart to text</p>
            <h3>Your request</h3>
          </div>
          <ShoppingBag aria-hidden="true" />
        </div>

        <div className="cart-lines">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <strong>Your cart is empty.</strong>
              <p>Pick a focaccia size to start, then add pastries, bread, or a board. Daje confirms availability and timing before we bake.</p>
            </div>
          ) : (
            cart.map((line) => (
              <div className="cart-line" key={line.key}>
                <div>
                  <strong>
                    {line.qty} x {line.name}
                  </strong>
                  <span>
                    {line.group}
                    {line.variant ? ` - ${line.variant}` : ""}
                  </span>
                  <div className="qty">
                    <button onClick={() => setQty(line.key, line.qty - 1)} type="button" aria-label={`Decrease ${line.name}`}>
                      <Minus size={14} />
                    </button>
                    <span>{line.qty}</span>
                    <button onClick={() => setQty(line.key, line.qty + 1)} type="button" aria-label={`Increase ${line.name}`}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="cart-line-right">
                  <strong>{money.format(line.unitPrice * line.qty)}</strong>
                  <button onClick={() => removeLine(line.key)} type="button" aria-label={`Remove ${line.name}`}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="checkout-form">
          <div className="total-row">
            <span>Total estimate</span>
            <strong>{money.format(subtotal)}</strong>
          </div>

          {cart.length > 0 ? (
            <div className="lead-time" aria-live="polite">
              <strong>Earliest pickup Daje should accept: {dateFormatter.format(leadTime.minDate)}</strong>
              {leadTime.reasons.map((reason) => (
                <span key={reason}>{reason}</span>
              ))}
            </div>
          ) : null}

          <label htmlFor="customer-name">
            Name
            <input
              id="customer-name"
              value={name}
              onChange={(event) => setName(event.target.value.slice(0, MAX_NAME_LENGTH))}
              placeholder="Maria Rossi"
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH}
            />
          </label>

          <label htmlFor="customer-phone">
            Phone for confirmation and reminders
            <input
              id="customer-phone"
              value={phone}
              onChange={(event) => setPhone(formatPhone(event.target.value))}
              placeholder="(508) 555-0123"
              inputMode="tel"
              autoComplete="tel"
              maxLength={14}
            />
          </label>

          <label htmlFor="customer-email">
            {emailRequired ? "Email for larger order details" : "Email (optional for pickup)"}
            <input
              id="customer-email"
              value={email}
              onChange={(event) => setEmail(event.target.value.slice(0, MAX_EMAIL_LENGTH))}
              placeholder="maria@example.com"
              inputMode="email"
              autoComplete="email"
              maxLength={MAX_EMAIL_LENGTH}
            />
            {emailRequired && emailValue.length === 0 ? <span className="field-help">Required for party, holiday, office, and recurring orders.</span> : null}
            {emailValue.length > 0 && !emailReady ? <span className="field-error">Enter a valid email address.</span> : null}
          </label>

          <label htmlFor="schedule-type">
            Order schedule
            <select id="schedule-type" value={scheduleType} onChange={(event) => setScheduleType(event.target.value as OrderScheduleType)}>
              {scheduleOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <span className="field-help">{schedule.helper}</span>
          </label>

          <label htmlFor="pickup-date">
            Pickup or start date
            <input
              id="pickup-date"
              type="date"
              min={leadTime.minDateValue}
              value={pickupDate}
              onChange={(event) => setPickupDate(event.currentTarget.value)}
              onInput={(event) => setPickupDate(event.currentTarget.value)}
            />
            {pickupDateError ? <span className="field-error">{pickupDateError}</span> : null}
          </label>

          <label htmlFor="pickup-window">
            Pickup window
            <select id="pickup-window" value={pickupWindow} onChange={(event) => setPickupWindow(event.target.value)}>
              <option value="">Select a pickup window</option>
              {pickupWindows.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>

          {scheduleType !== "one-time" ? (
            <label htmlFor="recurring-details">
              Recurring / event details
              <input
                id="recurring-details"
                value={recurringDetails}
                onChange={(event) => setRecurringDetails(event.target.value.slice(0, MAX_RECURRING_LENGTH))}
                placeholder="Example: every Friday for 8 weeks, or Easter Sunday pickup"
                maxLength={MAX_RECURRING_LENGTH}
              />
            </label>
          ) : null}

          <label htmlFor="order-notes">
            Notes for Daje
            <textarea
              id="order-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value.slice(0, MAX_NOTES_LENGTH))}
              maxLength={MAX_NOTES_LENGTH}
              placeholder="Optional: allergies, event timing, special pickup details"
            />
          </label>

          <label className="commitment" htmlFor="pickup-commitment">
            <input
              id="pickup-commitment"
              aria-label="I understand Daje bakes fresh, this pickup follows Daje's notice rules, pre-orders are payment-confirmed, and I can receive text pickup reminders."
              checked={commitment}
              onChange={(event) => setCommitment(event.target.checked)}
              type="checkbox"
            />
            <span>I understand Daje bakes fresh, this pickup follows Daje&apos;s notice rules, pre-orders are payment-confirmed, and I can receive text pickup reminders.</span>
          </label>

          <button className="primary-action" disabled={!canPrepare} onClick={handlePrepareText} type="button">
            <MessageSquareText size={18} />
            Open preorder text
            <ChevronRight size={17} />
          </button>

          <button className="ghost-action" disabled={cart.length === 0} onClick={clearOrder} type="button">
            Clear cart
          </button>

          <div className="trust-notes">
            <p>
              <Phone size={14} /> Texts go to {contact.preorderText}. The order is not sent until the customer presses send.
            </p>
            <p>
              <Clock size={14} /> {orderingRules.payment}
            </p>
            <p>
              <ShieldCheck size={14} /> No online payment is collected here yet; Daje reviews the request first.
            </p>
          </div>
        </div>

        <OrderTracker customerReady={customerReady} scheduleReady={scheduleReady} savedOrder={savedOrder} />
      </aside>
    </div>
  );
}

import {
  Truck,
  CreditCard,
  RotateCcw,
  UserCircle,
  Shirt,
} from "lucide-react";

export const FAQ_CATEGORIES = [
  {
    id: "orders",
    label: "Orders & Delivery",
    blurb: "Shipping times, tracking and delivery charges",
    icon: Truck,
  },
  {
    id: "payments",
    label: "Payments",
    blurb: "Cash on Delivery, cards and wallets",
    icon: CreditCard,
  },
  {
    id: "returns",
    label: "Returns & Exchanges",
    blurb: "7-day policy, refunds and exchanges",
    icon: RotateCcw,
  },
  {
    id: "account",
    label: "Account & Offers",
    blurb: "Sign up, passwords and promo codes",
    icon: UserCircle,
  },
  {
    id: "products",
    label: "Products & Sizing",
    blurb: "Fabric, fit, stock and authenticity",
    icon: Shirt,
  },
];

export const FAQS = [
  /* ---------- Orders & Delivery ---------- */
  {
    id: "delivery-time",
    category: "orders",
    question: "How long does delivery take across Pakistan?",
    answer:
      "Standard delivery takes 2 to 4 business days for major cities like Karachi, Lahore and Islamabad. Other cities and remote areas usually take 3 to 5 business days. You will see the estimated date at checkout before you place the order.",
  },
  {
    id: "free-shipping",
    category: "orders",
    question: "Is delivery free?",
    answer:
      "Delivery is free on all orders above Rs. 2,999 anywhere in Pakistan. For smaller orders, a flat shipping fee is added at checkout so you always know the final amount before confirming.",
  },
  {
    id: "track-order",
    category: "orders",
    question: "How can I track my order?",
    answer:
      "Once your order is dispatched, we send a tracking link by SMS and email. You can also open My Account, go to Order History and select the order to see its live status from confirmed to delivered.",
  },
  {
    id: "change-address",
    category: "orders",
    question: "Can I change my delivery address after placing an order?",
    answer:
      "Yes, as long as the order has not been shipped. Contact our support team on WhatsApp or email with your Order ID and the new address, and we will update it right away. Once an order is with the courier, the address can no longer be changed.",
  },
  {
    id: "missed-delivery",
    category: "orders",
    question: "What happens if I miss the delivery?",
    answer:
      "The courier will attempt delivery up to three times and will call you before each attempt. If you are unavailable, you can ask them to reschedule or share an alternate contact number. After three failed attempts the parcel returns to us.",
  },

  /* ---------- Payments ---------- */
  {
    id: "payment-methods",
    category: "payments",
    question: "Which payment methods do you accept?",
    answer:
      "We accept Cash on Delivery across Pakistan, Visa and Mastercard debit or credit cards, EasyPaisa, JazzCash and direct bank transfer.",
  },
  {
    id: "cod",
    category: "payments",
    question: "Is Cash on Delivery available in my city?",
    answer:
      "Yes. Cash on Delivery is available in every city across Pakistan with no hidden charges. Please keep the exact amount ready so the rider can hand over your parcel quickly.",
  },
  {
    id: "payment-safe",
    category: "payments",
    question: "Is it safe to pay online?",
    answer:
      "Yes. Online payments are processed through encrypted, PCI-compliant gateways. We never see or store your full card details. If you prefer not to pay online, Cash on Delivery is always an option.",
  },
  {
    id: "payment-failed",
    category: "payments",
    question: "My payment failed but money was deducted. What should I do?",
    answer:
      "Do not worry. Failed transactions are normally reversed by your bank within 3 to 7 working days. If the amount is not returned after that, send us your Order ID and a screenshot of the transaction and we will help you trace it.",
  },

  /* ---------- Returns & Exchanges ---------- */
  {
    id: "return-policy",
    category: "returns",
    question: "What is your return and exchange policy?",
    answer:
      "We offer a 7-day return and exchange policy from the date of delivery. Items must be unused, unwashed and in their original packaging with tags attached.",
  },
  {
    id: "how-to-return",
    category: "returns",
    question: "How do I start a return or exchange?",
    answer:
      "Message our support team on WhatsApp or email with your Order ID and the reason for the return. We will arrange a pickup or share the return address, and your exchange or refund is processed once the item passes a quick quality check.",
  },
  {
    id: "refund-time",
    category: "returns",
    question: "How long does a refund take?",
    answer:
      "Refunds are issued within 5 to 7 working days after we receive and inspect the item. Card payments go back to the original card, and Cash on Delivery orders are refunded by bank transfer or mobile wallet.",
  },
  {
    id: "damaged-item",
    category: "returns",
    question: "I received a damaged or wrong item. What now?",
    answer:
      "We are sorry about that. Please contact us within 48 hours of delivery with clear photos of the item and the parcel. We will send a replacement or a full refund at no extra cost to you.",
  },

  /* ---------- Account & Offers ---------- */
  {
    id: "create-account",
    category: "account",
    question: "Do I need an account to place an order?",
    answer:
      "An account lets you track orders, save addresses and check out faster, so we recommend creating one. It takes less than a minute from the Sign up button at the top of the page.",
  },
  {
    id: "reset-password",
    category: "account",
    question: "I forgot my password. How do I reset it?",
    answer:
      "Open the Log in page and select Forgot password. Enter your registered email and we will send you a secure link to set a new password. The link expires after a short time, so use it soon after it arrives.",
  },
  {
    id: "promo-code",
    category: "account",
    question: "How do I use a promo code?",
    answer:
      "Add your items to the cart and enter the code before you place the order. For example, CLOTHING20 gives flat 20% off on the new collection. Only one promo code can be applied per order.",
  },
  {
    id: "update-details",
    category: "account",
    question: "How can I update my profile or phone number?",
    answer:
      "Go to My Account, open Profile and edit your name, phone number or profile photo. You can also change your password from the same page.",
  },

  /* ---------- Products & Sizing ---------- */
  {
    id: "authentic",
    category: "products",
    question: "Are your products genuine?",
    answer:
      "Yes. Every item is sourced from trusted suppliers and the fabric is checked before dispatch. If you ever feel a product is not as described, our return policy has you covered.",
  },
  {
    id: "size-guide",
    category: "products",
    question: "How do I choose the right size?",
    answer:
      "Each product page lists the available sizes and fabric details. If you are between two sizes, we suggest going one size up for a relaxed fit. Our support team can also share exact measurements on request.",
  },
  {
    id: "out-of-stock",
    category: "products",
    question: "An item is out of stock. Will it come back?",
    answer:
      "Popular pieces are restocked regularly. Subscribe to our newsletter in the footer to hear about restocks and new arrivals first, or message us and we will tell you the expected date.",
  },
  {
    id: "color-difference",
    category: "products",
    question: "Will the colour look exactly like the photos?",
    answer:
      "We photograph products in natural light to stay as accurate as possible, but screen settings can make colours look slightly different. If the shade is not what you expected, you can return it within 7 days.",
  },
];

export const POPULAR_SEARCHES = ["Cash on Delivery", "Return", "Tracking", "Promo code", "Refund"];
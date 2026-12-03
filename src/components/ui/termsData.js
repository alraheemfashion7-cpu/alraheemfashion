import {
  FileText,
  UserCheck,
  Tag,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  Ticket,
  Globe,
  AlertTriangle,
  Scale,
  RefreshCw,
  Mail,
  Banknote,
} from "lucide-react";

export const TERMS_META = {
  updated: "November 12, 2026",
  effective: "November 12, 2026",
  readTime: "8 min read",
  email: "alraheemfashion7@gmail.com",
  phone: "+92 300 3911486",
  address: "Karachi, Pakistan",
};

export const HIGHLIGHTS = [
  {
    id: "returns",
    icon: RotateCcw,
    title: "7-day easy returns",
    text: "Return or exchange unused items within 7 days of delivery.",
  },
  {
    id: "shipping",
    icon: Truck,
    title: "Free delivery over Rs. 2,999",
    text: "Nationwide shipping, with free delivery on larger orders.",
  },
  {
    id: "cod",
    icon: Banknote,
    title: "Cash on Delivery",
    text: "Pay at your doorstep in every city across Pakistan.",
  },
  {
    id: "fair",
    icon: Scale,
    title: "Clear and fair terms",
    text: "Plain language that explains your rights and ours.",
  },
];

/*
  Block types:
  { type: "p", text }
  { type: "list", items: [] }
  { type: "table", head: [], rows: [[]] }
  { type: "note", text }
*/
export const SECTIONS = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    icon: FileText,
    blocks: [
      {
        type: "p",
        text: "Welcome to Al Raheem Fashion. These Terms and Conditions govern your use of our website and every order you place with us. By browsing the site, creating an account or placing an order, you confirm that you have read and agree to them.",
      },
      {
        type: "p",
        text: "If you do not agree with any part of these terms, please do not use the website. Our Privacy Policy explains how we handle your personal information and forms part of these terms.",
      },
    ],
  },
  {
    id: "account",
    title: "Eligibility and your account",
    icon: UserCheck,
    blocks: [
      {
        type: "p",
        text: "You must be at least 18 years old, or use the website under the supervision of a parent or guardian, to place an order. When you create an account you agree to:",
      },
      {
        type: "list",
        items: [
          "Provide accurate and up-to-date name, phone number and address details.",
          "Keep your password confidential and tell us at once if you think your account was accessed without permission.",
          "Take responsibility for all activity that happens under your account.",
        ],
      },
      {
        type: "p",
        text: "We may suspend or close an account that is used for fraud, abuse or breaks these terms.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Products, pricing and availability",
    icon: Tag,
    blocks: [
      {
        type: "p",
        text: "All prices are shown in Pakistani Rupees (PKR) and include applicable taxes unless stated otherwise. Shipping charges, if any, are shown at checkout before you confirm your order.",
      },
      {
        type: "p",
        text: "We work hard to describe and photograph products accurately, but colours may look slightly different on different screens and small variations in fabric or finish can occur. Products are sold while stock lasts.",
      },
      {
        type: "note",
        text: "If a product is listed at the wrong price because of a clear error, we may cancel the order and refund any payment made, or offer you the choice to buy at the correct price.",
      },
    ],
  },
  {
    id: "orders",
    title: "Placing and confirming orders",
    icon: ShoppingBag,
    blocks: [
      {
        type: "p",
        text: "Placing an order is an offer to buy. Your order is confirmed only when we send you a confirmation by SMS, email or phone call. You can follow its progress any time from My Account under Order History.",
      },
      {
        type: "p",
        text: "We may decline or cancel an order, for example when an item is out of stock, delivery details cannot be verified, a payment fails or we suspect fraud. If we cancel an order you have already paid for, you will receive a full refund.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    icon: CreditCard,
    blocks: [
      {
        type: "p",
        text: "We offer several ways to pay. Please choose the one that suits you at checkout.",
      },
      {
        type: "table",
        head: ["Method", "How it works", "Good to know"],
        rows: [
          [
            "Cash on Delivery",
            "Pay the rider in cash when your parcel arrives",
            "Available nationwide. Please keep the exact amount ready.",
          ],
          [
            "Debit or credit card",
            "Pay online with Visa or Mastercard through a secure gateway",
            "We do not store your full card details.",
          ],
          [
            "EasyPaisa and JazzCash",
            "Pay from your mobile wallet",
            "Keep the transaction reference until your order is confirmed.",
          ],
          [
            "Bank transfer",
            "Transfer the amount to our account and share the receipt",
            "The order is processed once the payment is verified.",
          ],
        ],
      },
      {
        type: "p",
        text: "Orders paid by Cash on Delivery may be refused at the door only for a valid reason such as a wrong or damaged item. Repeated refusal without reason may lead to Cash on Delivery being turned off for your account.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Shipping and delivery",
    icon: Truck,
    blocks: [
      {
        type: "list",
        items: [
          "Major cities such as Karachi, Lahore and Islamabad: usually 2 to 4 business days.",
          "Other cities and remote areas: usually 3 to 5 business days.",
          "Delivery is free for orders above Rs. 2,999. A flat fee applies to smaller orders and is shown at checkout.",
          "The courier will try to deliver up to three times and will call you before each attempt.",
        ],
      },
      {
        type: "p",
        text: "Delivery dates are estimates, not guarantees. Delays caused by weather, strikes, public holidays or courier problems are outside our control, but we will always help you track and resolve them. Risk in the products passes to you when they are delivered.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns, exchanges and refunds",
    icon: RotateCcw,
    blocks: [
      {
        type: "p",
        text: "We want you to love what you buy. If something is not right, you can return or exchange it under the rules below.",
      },
      {
        type: "table",
        head: ["Situation", "What to do", "Timeline"],
        rows: [
          [
            "Change of mind or wrong size",
            "Contact us with your Order ID. Items must be unused, unwashed and have tags and original packaging.",
            "Within 7 days of delivery",
          ],
          [
            "Damaged, defective or wrong item",
            "Send clear photos of the item and parcel. We replace it or refund you in full.",
            "Within 48 hours of delivery",
          ],
          [
            "Refund payout",
            "Refunds go to the original payment method, or by bank transfer or mobile wallet for Cash on Delivery.",
            "5 to 7 working days after we inspect the item",
          ],
        ],
      },
      {
        type: "note",
        text: "For hygiene reasons, some items such as innerwear and items marked as final sale cannot be returned unless they arrive damaged or incorrect. This is always stated on the product page.",
      },
    ],
  },
  {
    id: "promotions",
    title: "Promotions and promo codes",
    icon: Ticket,
    blocks: [
      {
        type: "list",
        items: [
          "Only one promo code can be used per order, and codes cannot be combined with other offers unless we say so.",
          "Codes have no cash value and may be limited by date, product, order amount or number of uses.",
          "We may withdraw a code that is misused or applied in error.",
        ],
      },
    ],
  },
  {
    id: "use",
    title: "Using our website",
    icon: Globe,
    blocks: [
      { type: "p", text: "When you use the website you agree not to:" },
      {
        type: "list",
        items: [
          "Break any law or use the site for fraud, including fake or abusive orders.",
          "Try to hack, overload or interfere with the website or other users' accounts.",
          "Copy, scrape or reuse our content for commercial purposes without written permission.",
          "Post false, offensive or misleading reviews or messages.",
        ],
      },
      {
        type: "p",
        text: "All text, logos, images, designs and the Al Raheem Fashion and Al Raheem Fashion names belong to us or our licensors and are protected by intellectual property laws. You may view and print pages for personal, non-commercial use only.",
      },
    ],
  },
  {
    id: "liability",
    title: "Disclaimers and limits of liability",
    icon: AlertTriangle,
    blocks: [
      {
        type: "p",
        text: "We do our best to keep the website available and error free, but we cannot promise it will always run without interruption. The website is provided \"as is\".",
      },
      {
        type: "p",
        text: "To the fullest extent allowed by law, we are not liable for indirect or consequential losses, and our total liability for any order is limited to the amount you paid for that order. Nothing in these terms limits any right you have under consumer protection laws that cannot be excluded.",
      },
    ],
  },
  {
    id: "law",
    title: "Governing law and disputes",
    icon: Scale,
    blocks: [
      {
        type: "p",
        text: "These terms are governed by the laws of Pakistan. If you have a complaint, please contact us first. Most issues can be solved quickly and fairly this way. If we cannot agree, the courts of Karachi, Pakistan will have jurisdiction.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    icon: RefreshCw,
    blocks: [
      {
        type: "p",
        text: "We may update these terms from time to time. The \"Last updated\" date at the top of this page shows when they last changed. Orders are governed by the terms in force when you placed them, and continued use of the website after a change means you accept the new terms.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    icon: Mail,
    blocks: [
      {
        type: "p",
        text: "Questions about these terms, an order or a return? Our team is here to help.",
      },
      {
        type: "list",
        items: [
          "Email: alraheemfashion7@gmail.com",
          "Phone: +92 300 3911486",
          "Address: Karachi, Pakistan",
        ],
      },
    ],
  },
];
import {
  Info,
  Database,
  Settings2,
  Cookie,
  Share2,
  CreditCard,
  Lock,
  UserCheck,
  Baby,
  RefreshCw,
  Mail,
  EyeOff,
  SlidersHorizontal,
} from "lucide-react";

export const PRIVACY_META = {
  updated: "November 12, 2026",
  effective: "November 12, 2026",
  readTime: "6 min read",
  email: "alraheemfashion7@gmail.com",
  phone: "+92 300 3911486",
  address: "Karachi, Pakistan",
};

export const HIGHLIGHTS = [
  {
    id: "no-sale",
    icon: EyeOff,
    title: "We never sell your data",
    text: "Your personal information is not sold to anyone, ever.",
  },
  {
    id: "cards",
    icon: CreditCard,
    title: "Cards stay with the bank",
    text: "Card payments run through secure gateways. We do not store full card numbers.",
  },
  {
    id: "control",
    icon: SlidersHorizontal,
    title: "You stay in control",
    text: "Access, correct or delete your data and unsubscribe at any time.",
  },
  {
    id: "secure",
    icon: Lock,
    title: "Secure by design",
    text: "Encrypted connections and access controls protect your account.",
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
    id: "overview",
    title: "Who we are and what this policy covers",
    icon: Info,
    blocks: [
      {
        type: "p",
        text: "Al Raheem Fashion (also shown as Al Raheem Fashion) is an online store that delivers clothing and lifestyle products across Pakistan. This Privacy Policy explains what personal information we collect, why we collect it, how we protect it and the choices you have.",
      },
      {
        type: "p",
        text: "It applies when you visit our website, create an account, place an order, contact our support team or subscribe to our newsletter. By using our website you agree to the practices described here.",
      },
    ],
  },
  {
    id: "collect",
    title: "Information we collect",
    icon: Database,
    blocks: [
      {
        type: "p",
        text: "We only collect what we need to run the store and serve you well. The table below shows each type of information and the reason we collect it.",
      },
      {
        type: "table",
        head: ["What we collect", "Examples", "Why we need it"],
        rows: [
          [
            "Account details",
            "Name, email address, password (stored in protected form), profile photo",
            "To create and secure your account and let you log in",
          ],
          [
            "Order and delivery details",
            "Delivery address, phone number, order notes, items purchased",
            "To confirm, pack, deliver and support your order",
          ],
          [
            "Payment information",
            "Chosen payment method, payment status and transaction reference",
            "To process payments and handle refunds",
          ],
          [
            "Messages you send us",
            "Contact form entries, WhatsApp and email conversations",
            "To answer your questions and resolve issues",
          ],
          [
            "Newsletter details",
            "Email address you enter in the footer or sign-up form",
            "To send offers and updates you asked for",
          ],
          [
            "Device and usage data",
            "Browser type, pages visited, approximate location, cart activity",
            "To keep the site working, prevent fraud and improve the shopping experience",
          ],
        ],
      },
    ],
  },
  {
    id: "use",
    title: "How we use your information",
    icon: Settings2,
    blocks: [
      { type: "p", text: "We use your information to:" },
      {
        type: "list",
        items: [
          "Process orders, arrange delivery and send order updates by SMS and email.",
          "Manage your account, saved details and order history.",
          "Provide customer support and handle returns, exchanges and refunds.",
          "Send promotions, new arrivals and offers when you have agreed to receive them.",
          "Detect and prevent fraud, abuse and security incidents.",
          "Understand how the website is used so we can fix problems and improve it.",
          "Meet our legal and accounting obligations.",
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    icon: Cookie,
    blocks: [
      {
        type: "p",
        text: "Cookies and similar storage are small files kept in your browser. We use them to keep you logged in, remember the items in your cart, protect your account and understand which pages are most useful.",
      },
      {
        type: "list",
        items: [
          "Essential: required for login, cart and checkout. The site cannot work without them.",
          "Preferences: remember choices you make, such as filters and sort order.",
          "Analytics: help us see how visitors use the website in aggregate.",
        ],
      },
      {
        type: "note",
        text: "You can clear or block cookies in your browser settings. If you block essential cookies, parts of the website such as login and checkout may stop working.",
      },
    ],
  },
  {
    id: "sharing",
    title: "How we share your information",
    icon: Share2,
    blocks: [
      {
        type: "p",
        text: "We do not sell or rent your personal information. We share it only with trusted partners who help us serve you, and only as much as they need:",
      },
      {
        type: "list",
        items: [
          "Courier and delivery partners receive your name, phone number and address to deliver your parcel.",
          "Payment providers and banks process your online payments.",
          "Hosting, database and authentication providers store and secure our website data.",
          "Messaging and email services send order updates and newsletters.",
          "Authorities, when we are required to do so by law or to protect our rights and customers.",
        ],
      },
      {
        type: "p",
        text: "These partners are only allowed to use your information to provide their service to us.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments and card security",
    icon: CreditCard,
    blocks: [
      {
        type: "p",
        text: "Cash on Delivery orders need no payment details from you online. For card, EasyPaisa, JazzCash or bank payments, the transaction is handled by the payment provider on an encrypted connection.",
      },
      {
        type: "p",
        text: "We do not store your full card number, expiry date or security code on our servers. We keep only the payment status and a transaction reference so we can confirm your order and process refunds.",
      },
    ],
  },
  {
    id: "security",
    title: "Data security and retention",
    icon: Lock,
    blocks: [
      {
        type: "p",
        text: "We protect your information with encrypted connections, protected password storage and role-based access so only authorised team members can see order data. No online service can promise perfect security, so please choose a strong, unique password and never share it.",
      },
      {
        type: "p",
        text: "We keep your information only as long as it is needed for the purposes above. Account and order records are kept while your account is active and for the period required for accounting, tax and dispute handling. After that they are deleted or anonymised.",
      },
    ],
  },
  {
    id: "rights",
    title: "Your choices and rights",
    icon: UserCheck,
    blocks: [
      { type: "p", text: "You are in control of your information. You can:" },
      {
        type: "list",
        items: [
          "View and update your name, phone number and profile photo from My Account.",
          "Ask for a copy of the personal information we hold about you.",
          "Ask us to correct information that is wrong or out of date.",
          "Ask us to delete your account and personal data, unless we must keep some records by law.",
          "Unsubscribe from marketing emails using the link in any email, or by contacting us.",
        ],
      },
      {
        type: "note",
        text: "To make a request, email us from your registered address. We may ask you to confirm your identity first, and we aim to reply within 7 working days.",
      },
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    icon: Baby,
    blocks: [
      {
        type: "p",
        text: "Our store is meant for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has given us their details, please contact us and we will remove them.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    icon: RefreshCw,
    blocks: [
      {
        type: "p",
        text: "We may update this policy when our practices or the law change. When we do, we will change the \"Last updated\" date at the top of this page, and for important changes we will also notify you by email or a notice on the website.",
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
        text: "If you have a question about this policy or want to use any of your rights, reach our team using the details below. We are happy to help.",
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
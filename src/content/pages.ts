import { product } from "@/config/product";

export const pages = {
  "docs/install": {
    title: "Install Migratora on Windows",
    description: "Prepare your Windows PC, install Migratora and activate your license when downloads open.",
    sections: [
      { title: "System requirements", content: "Migratora is packaged as a 64-bit Windows MSI installer. Use a supported Windows x64 PC with sufficient disk space for archives and restored files. Check the final compatibility list when the release becomes available." },
      { title: "Install the application", content: product.download.enabled ? "Download the official Windows MSI from the product page, run it and follow the Windows installer. Open Migratora from the Start menu." : "When distribution opens, download the official MSI from the delivery instructions, run it and follow the Windows installer. Open Migratora from the Start menu. The public installer is currently unavailable." },
      { title: "Activate your license", content: "Open License in Migratora and enter your issued license key. Internet access is required for activation and validation. Keep your key in a secure place." },
      { title: "Prepare both computers", content: "Install Migratora on the computers covered by your license. Install required destination applications, choose backup items on the old PC and store the encrypted archive somewhere accessible to the destination PC." },
    ],
  },
  "docs/purchase": {
    title: "Purchase and delivery",
    description: "Purchase Migratora for $29.99 USD with a perpetual two-device individual license.",
    sections: [
      { title: "Price and availability", content: "Migratora costs $29.99 USD as a one-time purchase for two Windows PCs. No subscription or renewal fee. Applicable taxes and payment details are shown at checkout." + (product.checkout.enabled ? "" : " Sales will open after payment-provider approval.") },
      { title: "Delivery", content: "Computora AI sends your license key and official installation instructions by email after verifying payment. Keep your receipt and license key in a safe place." },
      { title: "Purchase support", content: "If delivery or activation fails, retain your order reference and contact support@computoraai.com. Never send your archive password or license key in an unsolicited message." },
    ],
  },
  "docs/privacy": {
    title: "Privacy and local backups",
    description: "How Migratora handles your archives and website privacy choices.",
    sections: [
      { title: "Your archives", content: "Migratora creates encrypted local backups of selected supported preferences or personal files. Keep the archive and its password secure. Moving archives between devices is your responsibility." },
      { title: "License connectivity", content: "License activation and validation require an internet connection. Final licensing and privacy disclosures will be provided before checkout opens." },
      { title: "Website privacy", content: "The website stores your optional-service preference locally. Optional Google Analytics, when configured, is enabled only after your consent. You can change your choice using Privacy Settings in the footer." },
    ],
  },
  "legal/privacy": {
    title: "Privacy policy",
    description: "How Computora AI handles Migratora website, purchase, support and license information.",
    sections: [
      { title: "Publisher and contact", content: "Migratora is published under the Computora AI commercial brand. Contact support@computoraai.com with privacy questions or requests concerning your information." },
      { title: "Local archive workflow", content: "Selected backup and restore data is handled locally by the desktop application. Keep encrypted archives and their passwords secure." },
      { title: "License validation", content: "The application uses Keygen for internet-based license activation and validation. License information and a device identifier are used to verify access and enforce the two-device allowance." },
      { title: "Website analytics", content: "The website remembers your privacy preference locally. Google Analytics may receive page views and purchase-intent events only if it is configured and you allow optional analytics. Use Privacy Settings to withdraw consent." },
      { title: "Purchases and support", content: "Paddle and Gumroad process purchases made through their respective checkouts under their own privacy notices. Computora AI uses order references, buyer email addresses and relevant support correspondence to verify orders, deliver licenses, provide support, manage refunds and meet accounting obligations. Information is retained as needed for these purposes and applicable legal obligations." },
    ],
  },
  "legal/terms": {
    title: "Terms of Service and Software License",
    description: "Migratora perpetual individual software license, device allowance and purchase terms.",
    sections: [
      { title: "License grant", content: "Computora AI grants the purchaser a perpetual individual license to use Migratora on up to two Windows PCs for ordinary personal and individual professional use, subject to these terms. The $29.99 USD purchase is a one-time payment with no subscription or renewal fee." },
      { title: "Activation and replacements", content: "Internet access is required for license activation and validation. Legitimate computer replacements and reinstallations may be arranged through support@computoraai.com. Unauthorized redistribution, resale and public sharing of license keys are prohibited." },
      { title: "Updates", content: "Free updates to Migratora, including major upgrades, are included when released. Separate new products are not included. There is no promise of indefinite software development or compatibility with every future operating system." },
      { title: "Your migration responsibilities", content: "Only back up and transfer files and settings you are authorized to use. Review restore previews, keep independent backups of important information and retain the archive password." },
      { title: "Purchase and consumer rights", content: "Paddle and Gumroad handle transactions made through their respective checkouts. The Migratora refund policy provides compatibility protection. Mandatory consumer rights take precedence over these terms. Contact support@computoraai.com for purchase or license questions." },
    ],
  },
  "legal/refunds": {
    title: "Refund Policy",
    description: "Migratora 14-day unresolved system-compatibility refund protection and consumer rights.",
    sections: [
      { title: "14-day compatibility protection", content: "If an unresolved system-compatibility issue prevents you from using Migratora, you may request a refund within 14 days of purchase after contacting technical support. Keep your order receipt and describe the issue to support@computoraai.com." },
      { title: "Refund processing", content: "Refunds for Paddle purchases are processed through Paddle; refunds for Gumroad purchases are processed through Gumroad. Use the relevant order receipt or contact support with your order reference." },
      { title: "Mandatory consumer rights", content: "Applicable statutory refund, withdrawal and other consumer rights always take precedence. Contacting technical support is not a condition for exercising mandatory statutory rights." },
    ],
  },
};

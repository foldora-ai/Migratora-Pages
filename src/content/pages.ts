import { product } from "@/config/product";

export const plannerSlug = "free-pc-migration-planner";

export const pages = {
  [plannerSlug]: {
    title: "Free PC Migration Planner for Windows",
    description: "Build a free Windows migration checklist for your applications, files, browser bookmarks and settings. Track each step and export your checklist as a text file.",
    sections: [],
  },
  "guides/transfer-windows-terminal-settings": {
    title: "Transfer Windows Terminal settings to a new PC",
    description: "To keep the new PC's shell profiles, move only the preferences you need. Start with one visible change you can check in a fresh Terminal window.",
    sections: [
      {
        title: "Are you moving the window or the shells?",
        content: "A dark window, tab width and confirmation when closing all tabs are Terminal preferences. A tab that launches a particular shell can depend on an installed program, a starting directory and a profile on the old PC. If you need that tab, first install its shell and check the destination path on the new computer. Migratora transfers selected preferences. It does not recreate your shell environment or import the entire profiles list.",
      },
      {
        title: "1. Match the edition before opening settings.json",
        content: "Open the edition you use on the old PC and check the settings you care about. Stable, Preview and unpackaged Windows Terminal use separate settings files. On the new PC, open the intended edition, save a preference and close Terminal. Keep an independent copy of its settings.json before making changes. If an edition has no settings file yet, initialize it before trying a restore.",
      },
      {
        title: "2. Choose the smallest transfer",
        content: "For a single preference, change it directly in Terminal on the new PC. For several settings, select the Windows Terminal preferences in Migratora on the old PC and create an encrypted backup. For example, transfer the theme and tab width mode but leave the new computer's close confirmation setting in place.",
      },
      {
        title: "3. Preview the destination",
        content: "Transfer the archive to the new PC, open it in Migratora and review the target Terminal edition. Compare the proposed values with what is already there. Leave out changes you want to keep local to this computer. Approve only the overwrites you recognize. If you use Stable and the destination shows Windows Terminal Preview, stop and check the target before applying anything.",
      },
      {
        title: "4. Check a fresh window",
        content: "Reopen the same edition and inspect the tab bar. Compare the theme and tab widths with the old window. If the window looks right but a particular shell still fails to start, check its executable and startup directory separately. Reapplying the appearance preferences will not install a missing shell.",
      },
    ],
  },
  "alternatives/cloneapp": {
    title: "A CloneApp alternative for selective Windows settings backup",
    description: "Moving to a second Windows PC? Use this checklist to decide whether selected preferences, exported bookmarks and personal files cover the parts of your setup you need.",
    sections: [
      {
        title: "When does Migratora fit a CloneApp workflow?",
        content: "Consider Migratora if you want to review individual supported settings on a freshly installed PC. If your recovery plan depends on restoring an existing CloneApp backup, keep that backup and its original restore software. Migratora needs its own archive. Make a new one while you still have access to the working Windows account.",
      },
      {
        title: "List what you would miss on Monday morning",
        content: "Write down one check for each application. For example, you may want Terminal to use a dark theme, your editor to keep its indentation preferences and your browser to show the same bookmarks. Check the proposed items against that list before retiring the old PC. A listed application does not imply every option or plugin is covered.",
      },
      {
        title: "What belongs in the archive?",
        content: "Migratora supports selected settings for VS Code Stable, Windows Terminal, Git and Notepad++. Check the specific preferences that appear in your backup selection before you depend on them. Plan separately for plugins and open editing sessions. Export bookmarks from Chrome, Edge or Firefox as HTML for bookmark transfer. Keep independent copies of your work files.",
      },
      {
        title: "When to choose another method",
        content: "If only one preference matters, it may be quicker to set it by hand. For a full application environment, use the application's own export where available and keep the installers and sign-in details you need. An inventory comparison can identify missing applications and version differences, but you still install the applications yourself. A disk image is a different kind of backup.",
      },
      {
        title: "Check a small restore before switching PCs",
        content: "Create an encrypted archive on the source PC and keep its password separately. Install the destination applications and open them once. Select a few settings from the archive, inspect the restore preview and approve only the intended replacements. Check that the selected preferences survived an application restart. Verify the other items on your list before you retire the original setup.",
      },
    ],
  },
  "docs/install": {
    title: "Install Migratora on Windows",
    description: "Prepare your Windows PC, install Migratora and activate it with your license key.",
    sections: [
      { title: "System requirements", content: "Migratora is packaged as a 64-bit Windows MSI installer. Use a supported Windows x64 PC with sufficient disk space for archives and restored files. Check the system requirements before installation." },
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
      { title: "License connectivity", content: "License activation and validation require an internet connection. Review the license terms and privacy policy before purchase." },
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
